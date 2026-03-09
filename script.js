
const deleteBtns = document.querySelectorAll(".delete-button");
const unorderedList = document.querySelector("#list");

const text = document.querySelector("#text");
const amount = document.querySelector("#amount");
const All_TransactionBtn = document.querySelector("#all-transaction");

let totalincome = 0;
let totalexpense = 0;
let yourBalance = document.querySelector('.your-balance');

let transactions = [];

 let savedData = localStorage.getItem("transactions");
    if(savedData){
        transactions=JSON.parse(savedData);
    }

   transactions.forEach(transaction => {

    const list = document.createElement("li");
    list.textContent = transaction.text;

    const span = document.createElement("span");
    span.innerText = `$${transaction.amount}`;
    list.appendChild(span);

    const deletebtn = document.createElement("button");
    deletebtn.textContent = "delete";
    deletebtn.classList.add("delete-button");
    list.appendChild(deletebtn);

    deletebtn.addEventListener('click', function () {

        transactions = transactions.filter(t => t.id !== transaction.id);

        localStorage.setItem("transactions", JSON.stringify(transactions));

        list.remove();
    });

    if (transaction.amount < 0) {
        list.classList.add("list-minus");
    } else {
        list.classList.add("list-plus");
    }

    unorderedList.appendChild(list);

    let incomeAmounts = transactions
    .filter(t => t.amount > 0)
    .map(t => t.amount);

let expenseAmounts = transactions
    .filter(t => t.amount < 0)
    .map(t => t.amount);

totalincome = incomeAmounts.reduce((acc, curr) => acc + curr, 0);
totalexpense = expenseAmounts.reduce((acc, curr) => acc + curr, 0);

let income = document.querySelector(".income p");
let expense = document.querySelector(".expense p");

income.textContent = `$${totalincome}`;
expense.textContent = `$${Math.abs(totalexpense)}`;

yourBalance.textContent = `$${totalincome + totalexpense}`;

});


deleteBtns.forEach(button => {
    button.addEventListener('click', function () {

        this.parentElement.remove();
    });

});


All_TransactionBtn.addEventListener('click', () => {



    let transaction = {
        "id": Date.now(),
        "text": text.value,
        "amount": Number(amount.value)
    };

    transactions.push(transaction);

    let data = JSON.stringify(transactions);
    localStorage.setItem("transactions",data);

   

    let incomeAmounts = transactions
        .filter(t => t.amount > 0)
        .map(t => t.amount);
    let expenseAmounts = transactions
        .filter(t => t.amount < 0)
        .map(t => t.amount);

    totalincome = incomeAmounts.reduce((acc, curr) => acc + curr, 0);
    totalexpense = expenseAmounts.reduce((acc, curr) => acc + curr, 0);

    const list = document.createElement("li");
    list.textContent = text.value;
    unorderedList.appendChild(list);

    const span = document.createElement("span");
    span.innerText = `$${amount.value}`;
    list.appendChild(span);

    const deletebtn = document.createElement("button");
    deletebtn.textContent = "delete";
    deletebtn.classList.add("delete-button");
    list.appendChild(deletebtn);

    deletebtn.addEventListener('click', function () {

        transactions = transactions.filter(t => t.id !== transaction.id);

            localStorage.setItem("transactions",JSON.stringify(transactions));

        list.remove();

        let incomeAmounts = transactions
            .filter(t => t.amount > 0)
            .map(t => t.amount);

        let expenseAmounts = transactions
            .filter(t => t.amount < 0)
            .map(t => t.amount);

        totalincome = incomeAmounts.reduce((acc, curr) => acc + curr, 0);
        totalexpense = expenseAmounts.reduce((acc, curr) => acc + curr, 0);

        income.textContent = `$${totalincome}`;
        expense.textContent = `$${Math.abs(totalexpense)}`;
        yourBalance.textContent = `$${totalincome + totalexpense}`;
    });
    if (transaction.amount < 0) {
        list.classList.add("list-minus");
    } else {
        list.classList.add("list-plus");
    }

    let income = document.querySelector(".income p");
    let expense = document.querySelector(".expense p");


    income.textContent = `$${totalincome}`;
    expense.textContent = `$${Math.abs(totalexpense)}`;

    yourBalance.textContent = `$${totalincome + totalexpense}`;

    text.value = "";
    amount.value = "";



});