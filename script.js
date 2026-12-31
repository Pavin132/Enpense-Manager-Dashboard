// Read saved transactions, or start with an empty list.
let transactions = [];
try {
  const saved = JSON.parse(localStorage.getItem("transactions"));
  if (Array.isArray(saved)) transactions = saved;
} catch (error) {
  document.getElementById("message").textContent = "Saved data could not be loaded.";
}

const form = document.getElementById("transactionForm");
const list = document.getElementById("transactions");
const message = document.getElementById("message");

function save() {
  try {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  } catch (error) {
    message.textContent = "Storage is unavailable. Changes may not be saved.";
  }
}

function showTransactions() {
  list.replaceChildren();
  let income = 0;
  let expense = 0;

  transactions.forEach((item, index) => {
    if (item.type === "income") income += item.amount;
    else expense += item.amount;

    const row = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = item.description + " - ₹" + item.amount.toFixed(2) + " (" + item.type + ")";

    const button = document.createElement("button");
    button.textContent = "Delete";
    button.type = "button";
    button.addEventListener("click", () => {
      transactions.splice(index, 1);
      save();
      showTransactions();
    });

    row.append(text, button);
    list.append(row);
  });

  if (transactions.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No transactions yet.";
    list.append(empty);
  }

  document.getElementById("income").textContent = "₹" + income.toFixed(2);
  document.getElementById("expense").textContent = "₹" + expense.toFixed(2);
  document.getElementById("balance").textContent = "₹" + (income - expense).toFixed(2);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const description = document.getElementById("description").value.trim();
  const amount = Number(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  if (!description || !Number.isFinite(amount) || amount <= 0 || amount > 10000000) {
    message.textContent = "Enter a description and a valid positive amount.";
    return;
  }

  transactions.push({ description, amount: Math.round(amount * 100) / 100, type });
  save();
  showTransactions();
  form.reset();
  message.textContent = "Transaction added.";
});

showTransactions();
