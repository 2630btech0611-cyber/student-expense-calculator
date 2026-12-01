// State variables
let totalBudget = 0;
let expenses = [];

// DOM Elements
const budgetInput = document.getElementById('budget-input');
const setBudgetBtn = document.getElementById('set-budget-btn');
const totalBudgetEl = document.getElementById('total-budget');
const totalExpensesEl = document.getElementById('total-expenses');
const remainingBudgetEl = document.getElementById('remaining-budget');
const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');

// Event Listener: Set Budget
setBudgetBtn.addEventListener('click', () => {
    const value = parseFloat(budgetInput.value);
    if (value > 0) {
        totalBudget = value;
        budgetInput.value = '';
        updateSummary();
    } else {
        alert('Please enter a valid budget amount.');
    }
});

// Event Listener: Add Expense
expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('expense-name').value;
    const amount = parseFloat(document.getElementById('expense-amount').value);
    const category = document.getElementById('expense-category').value;

    if (name.trim() === '' || isNaN(amount) || amount <= 0) {
        alert('Please enter a valid expense name and amount.');
        return;
    }

    const expense = {
        id: Date.now(),
        name,
        amount,
        category
    };

    expenses.push(expense);
    expenseForm.reset();
    renderExpenses();
    updateSummary();
});

// Function: Render Expenses to DOM
function renderExpenses() {
    expenseList.innerHTML = '';

    expenses.forEach((expense) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>${expense.name}</strong> (${expense.category}) - ${expense.amount}</span>
            <button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>
        `;
        expenseList.appendChild(li);
    });
}

// Function: Delete Expense
function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    renderExpenses();
    updateSummary();
}

// Function: Update Budget & Expense Totals
function updateSummary() {
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    const remaining = totalBudget - totalExpenses;

    totalBudgetEl.textContent = totalBudget.toFixed(2);
    totalExpensesEl.textContent = totalExpenses.toFixed(2);
    remainingBudgetEl.textContent = remaining.toFixed(2);

    // Highlight remaining budget in red if negative
    remainingBudgetEl.style.color = remaining < 0 ? '#dc3545' : '#28a745';
}