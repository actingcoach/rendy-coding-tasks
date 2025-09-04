// test.js

const calculateRentalCost = require('./costCalculator');

function runTests() {
    console.log("Running Rental Cost Calculator tests...\n");

    // Scenario 1: A regular 3-day rental at $20/day
    const cost1 = calculateRentalCost(20, 3, false);
    console.log(`Scenario 1: 3-day rental, regular item. Expected: 60. Actual: ${cost1}`);
    console.log(cost1 === 60 ? "✅ Test Passed!\n" : "❌ Test Failed!\n");

    // Scenario 2: A regular 10-day rental with a 20% discount
    const cost2 = calculateRentalCost(20, 10, false);
    console.log(`Scenario 2: 10-day rental, regular item. Expected: 160. Actual: ${cost2}`);
    console.log(cost2 === 160 ? "✅ Test Passed!\n" : "❌ Test Failed!\n");

    // Scenario 3: A 5-day rental for a premium item
    const cost3 = calculateRentalCost(20, 5, true);
    console.log(`Scenario 3: 5-day rental, premium item. Expected: 150. Actual: ${cost3}`);
    console.log(cost3 === 150 ? "✅ Test Passed!\n" : "❌ Test Failed!\n");

    // Scenario 4: An 8-day rental for a premium item (with discount and fee)
    const cost4 = calculateRentalCost(20, 8, true);
    console.log(`Scenario 4: 8-day rental, premium item. Expected: 178. Actual: ${cost4}`);
    console.log(cost4 === 178 ? "✅ Test Passed!\n" : "❌ Test Failed!\n");
}

runTests();
