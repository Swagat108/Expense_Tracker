document.addEventListener("DOMContentLoaded",()=>{

    const expenseForm = document.getElementById("expense-form");
    const expenseNameInput = document.getElementById("expense-name");
    const expenseAmountInput = document.getElementById("expense-amount");
    const expenseList = document.getElementById("expense-list");
    const totalAmount = document.getElementById("total-amount");
    
    let expense = JSON.parse(localStorage.getItem("exp")) || [];
    saveExpense();
    renderExpense();
    expenseForm.addEventListener("submit",(e)=>{

        e.preventDefault();
        let expenseName = expenseNameInput.value.trim();
        let expenseAmount = parseFloat(expenseAmountInput.value.trim());

        if(expenseName!="" && !isNaN(expenseAmount) && expenseAmount > 0)
        {

            let expenseObject = 
            {
                id: Date.now(),
                name : expenseName,
                price: expenseAmount,
            }
            expense.push(expenseObject);
            saveExpense();
            renderExpense();
            expenseAmountInput.value = "";
            expenseNameInput.value = "";

        }

    })

    function saveExpense()
    {
        localStorage.setItem("exp",JSON.stringify(expense));
    }
    function renderExpense()
    {
        expenseList.innerHTML = "";
        let total = 0;
        expense.forEach(element => {
            
            const list = document.createElement("li");
            list.innerHTML = `
            <span>${element.name} - $${element.price}</span>
            <button data-id = "${element.id}">delete</button>
        `
            expenseList.appendChild(list);
            total+=element.price;
        });
        totalAmount.textContent = `${total}`;

    }

    expenseList.addEventListener("click",(e)=>{

        if(e.target.tagName == 'BUTTON')
        {
            const ID = parseInt(e.target.getAttribute('data-id'));
            expense = expense.filter((element)=>element.id!= ID );
            saveExpense();
            renderExpense();
        } 
    })
   
})