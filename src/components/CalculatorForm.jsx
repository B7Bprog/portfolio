"use client";

import { Box, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import { calculatePayments } from "@/calculatorUtil";
// Your util function copied here (or import it from utils)
// function calculatePayments(totalBill, daysAtHome) {
//   const totalDays = daysAtHome.reduce((sum, d) => sum + d, 0);

//   if (totalDays === 0) {
//     throw new Error("Total presence days cannot be zero.");
//   }

//   return daysAtHome.map((d) => {
//     const ratio = d / totalDays;
//     return Number((totalBill * ratio).toFixed(2));
//   });
// }

export default function RentCalculatorForm() {
  const [inputs, setInputs] = useState({
    totalBill: "",
    days1: "",
    days2: "",
  });

  const [finalDays, setFinalDays] = useState({
    days1: "",
    days2: "",
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setInputs({
      ...inputs,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    try {
      const totalBill = Number(inputs.totalBill);
      const p1 = Number(inputs.days1);
      const p2 = Number(inputs.days2);

      setFinalDays({ days1: inputs.days1, days2: inputs.days2 });

      if (totalBill <= 0) {
        throw new Error("Total bill must be greater than 0.");
      }
      if (p1 < 0 || p2 < 0) {
        throw new Error("Days cannot be negative.");
      }

      if (p1 > 31 || p2 > 31) {
        throw new Error("Days cannot be more than 31.");
      }

      const payments = calculatePayments(totalBill, [p1, p2]);
      setResult(payments);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3,
        width: "100%",
        my: 2,
      }}
    >
      <Typography variant="h4">Calculator</Typography>

      <TextField
        name="totalBill"
        label="Total Bill (€)"
        type="number"
        value={inputs.totalBill}
        onChange={handleChange}
        variant="outlined"
        required
        sx={{ width: "90%" }}
      />

      <TextField
        name="days1"
        label="Mika's Days at Home"
        type="number"
        value={inputs.days1}
        onChange={handleChange}
        variant="outlined"
        required
        sx={{ width: "90%" }}
      />

      <TextField
        name="days2"
        label="Béla's Days at Home"
        type="number"
        value={inputs.days2}
        onChange={handleChange}
        variant="outlined"
        required
        sx={{ width: "90%" }}
      />

      <Button type="submit" variant="contained" size="large">
        Calculate
      </Button>

      {error && (
        <Typography color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}

      {result && (
        <Box sx={{ mt: 0, textAlign: "center" }}>
          <Typography variant="h3">Results</Typography>
          <Typography variant="h6" sx={{ mt: 2 }}>
            Mika ({finalDays.days1} days): €{result[0]}
          </Typography>
          <Typography variant="h6">
            Béla ({finalDays.days2} days): €{result[1]}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
