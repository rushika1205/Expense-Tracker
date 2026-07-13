document.addEventListener("DOMContentLoaded", () => {

    const expenseForm = document.getElementById("expense-form");
    const expenseNameInput = document.getElementById("expense-name");
    const expenseAmountInput = document.getElementById("expense-amount");

    const expenseList = document.getElementById("expense-list");
    const totalAmountDisplay = document.getElementById("total-amount");

    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    displayExpenses();
    updateTotal();

    expenseForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = expenseNameInput.value.trim();
        const amount = parseFloat(expenseAmountInput.value);

        if (name !== "" && !isNaN(amount) && amount > 0) {

            const newExpense = {
                id: Date.now(),
                name: name,
                amount: amount
            };

            expenses.push(newExpense);

            saveToLocalStorage();
            displayExpenses();
            updateTotal();

            expenseNameInput.value = "";
            expenseAmountInput.value = "";
        }

    });

    function displayExpenses() {

        expenseList.innerHTML = "";

        expenses.forEach((exp) => {

            const li = document.createElement("li");

            li.innerHTML = `
                <span>${exp.name}</span>
                <span>$${exp.amount.toFixed(2)}</span>
                <button class="delete-btn" data-id="${exp.id}">
                    Delete
                </button>
            `;

            expenseList.appendChild(li);

        });

    }

    function calculateTotal() {

        return expenses.reduce((total, expense) => {
            return total + expense.amount;
        }, 0);

    }

    function updateTotal() {

        const total = calculateTotal();
        totalAmountDisplay.textContent = total.toFixed(2);

    }

    function saveToLocalStorage() {

        localStorage.setItem("expenses", JSON.stringify(expenses));

    }

    expenseList.addEventListener("click", (e) => {

        if (e.target.classList.contains("delete-btn")) {

            const id = Number(e.target.dataset.id);

            expenses = expenses.filter(exp => exp.id !== id);

            saveToLocalStorage();
            displayExpenses();
            updateTotal();

        }

    });

});