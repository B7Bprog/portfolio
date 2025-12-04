/**
 * Calculate how much each person should pay based on presence days.
 *
 * Formula:
 * T = total bill for the month
 * d[i] = days person i was at home
 * D = sum of all d[i]
 * Payment[i] = T * (d[i] / D)
 *
 * @param {number} totalBill
 * @param {number[]} daysAtHome
 * @returns {number[]}
 */
export function calculatePayments(totalBill, daysAtHome) {
  // Total "presence days"
  const totalDays = daysAtHome.reduce((sum, d) => sum + d, 0);

  if (totalDays === 0) {
    throw new Error("Total presence days cannot be zero.");
  }

  // Calculate payment for each person
  return daysAtHome.map((d) => {
    const ratio = d / totalDays; // person's share of presence
    return Number((totalBill * ratio).toFixed(2));
  });
}
