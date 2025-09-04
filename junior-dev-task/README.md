# Rendy: Junior Developer Live Coding Task

This is a live coding task designed to assess your fundamental programming skills. The task is to complete a single function and verify its correctness using a simple test file.

### The Task:

Your goal is to complete the `calculateRentalCost` function in `costCalculator.js`. The function should calculate the total rental cost based on the following rules:

1.  The base cost is the `dailyRate` multiplied by the `rentalDays`.
2.  If the rental period is **7 days or longer**, apply a **20% discount** to the total cost.
3.  If the rental item has a `premium` flag set to `true`, add a **$50 service fee** to the final cost.

### Getting Started:

1.  Open `costCalculator.js` and add your code to complete the function.

2.  Once you believe your function is correct, open a terminal and run the test file to verify your logic:
    ```
    node test.js
    ```
3.  The test output will tell you if your function is passing the provided scenarios.
