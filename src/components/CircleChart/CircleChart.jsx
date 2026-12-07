import "./CircleChart.css";
import { formatInr } from "../../currency";

export default function CircleChart({ principal, interest, ready }) {
  const total = principal + interest;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const principalLength = ready && total > 0 ? (principal / total) * circumference : 0;

  return (
    <section className="circle-chart">
      <h2>Payment split</h2>
      {ready ? (
        <>
          <svg viewBox="0 0 140 140" width="200" height="200" role="img" aria-label="Principal and interest split">
            <circle cx="70" cy="70" r={radius} fill="none" stroke="#f4a261" strokeWidth="16" />
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="#2a6fdb"
              strokeWidth="16"
              strokeDasharray={`${principalLength} ${circumference}`}
              transform="rotate(-90 70 70)"
            />
          </svg>
          <ul>
            <li>
              <span className="swatch principal" />
              Principal
              <strong>{formatInr(principal)}</strong>
            </li>
            <li>
              <span className="swatch interest" />
              Interest
              <strong>{formatInr(interest)}</strong>
            </li>
          </ul>
        </>
      ) : (
        <p className="circle-empty">Enter valid loan details to see how principal and interest compare.</p>
      )}
    </section>
  );
}
