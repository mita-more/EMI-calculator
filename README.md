# Loan EMI calculator

A small React calculator for a loan's monthly EMI and total interest.

Enter the loan amount, the annual interest rate, and the tenure in months. The page checks those inputs, then shows the monthly EMI, total interest, and total payment. A circle chart shows how much of the payment is principal and how much is interest.

## Run it

```powershell
npm install
npm run dev

```

Open http://localhost:5173.

## Project structure

- `index.html` is the page shell. It loads the React app.
- `package.json` lists the React and Vite dependencies and the `dev` script.
- `vite.config.js` is the Vite setup for React.
- `.gitignore` keeps `node_modules` and `dist` out of GitHub.
- `src/main.jsx` starts React and renders `App`.
- `src/index.css` sets the page background and font.
- `src/App.jsx` holds the inputs and passes the result to the two components.
- `src/App.css` places the form and the chart side by side.
- `src/emi.js` validates the inputs and calculates the EMI.
- `src/currency.js` formats amounts as Indian rupees.
- `src/components/LoanCalculator/LoanCalculator.jsx` is the form and the results.
- `src/components/LoanCalculator/LoanCalculator.css` styles the form and the EMI numbers.
- `src/components/CircleChart/CircleChart.jsx` is the principal and interest chart.
- `src/components/CircleChart/CircleChart.css` styles the circle and its labels.