let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
const form = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const filterSelect = document.getElementById("filter");
const list = document.getElementById("expenseList");
const balanceDisplay = document.getElementById("totalExpenses");
function showExpenses() {
  list.innerHTML = "";
  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    const item = expenses[i];
    total = total + item.amount;
    if (filterSelect.value === "All" || item.category === filterSelect.value) {
      const li = document.createElement("li");
      li.innerHTML =
        "<span><strong>" + item.title + "</strong> (" + item.category + ") - ₹" + item.amount + "</span>" +
        "<button type='button' class='delete-btn' onclick='deleteExpense(" + i + ")'>Delete</button>";
      list.appendChild(li);
    }
  }
  balanceDisplay.textContent = total;
}
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const newExpense = {
    title: titleInput.value.trim(),
    amount: Number(amountInput.value),
    category: categoryInput.value
  };
  expenses.push(newExpense);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  titleInput.value = "";
  amountInput.value = "";
  showExpenses();
});
function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  showExpenses();
}
filterSelect.addEventListener("change", showExpenses);
showExpenses();
