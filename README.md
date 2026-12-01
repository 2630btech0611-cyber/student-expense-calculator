# student-expense-calculator# student-expense-calculator<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Expense Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Expense Calculator</h1>

        <!-- Budget Section -->
        <div class="budget-section">
            <label for="budget-input">Set Total Budget (₹ / $):</label>
            <input type="number" id="budget-input" placeholder="e.g., 5000">
            <button id="set-budget-btn">Set Budget</button>
        </div>

        <!-- Summary Cards -->
        <div class="summary">
            <div class="card">
                <h3>Total Budget</h3>
                <p id="total-budget">0</p>
            </div>
            <div class="card">
                <h3>Total Expenses</h3>
                <p id="total-expenses">0</p>
            </div>
            <div class="card">
                <h3>Remaining</h3>
                <p id="remaining-budget">0</p>
            </div>
        </div>

        <!-- Add Expense Form -->
        <form id="expense-form">
            <input type="text" id="expense-name" placeholder="Expense Name (e.g., Lunch)" required>
            <input type="number" id="expense-amount" placeholder="Amount" required>
            <select id="expense-category">
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Books/Supplies">Books & Supplies</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>
            </select>
            <button type="submit">Add Expense</button>
        </form>

        <!-- Expense List -->
        <h2>Expense History</h2>
        <ul id="expense-list"></ul>
    </div>

    <script src="script.js"></script>
</body>
</html><!DOCTYPE html>