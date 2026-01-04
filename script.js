const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const totalPrice = document.getElementById('total-price');

let totalAmount = 0;

expenseForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('item-name').value;
  const amount = parseFloat(document.getElementById('item-amount').value);

  if (name && amount > 0) {
    addExpense(name, amount);
    updateTotal(amount);
    expenseForm.reset();
  }
});

function addExpense(name, amount) {
  const li = document.createElement('li');

  const priceColor = amount > 500000 ? 'text-danger' : 'text-success';
  li.innerHTML = `
  <span class="item-text">${name}</span>
  <span class="${priceColor}"> ${amount.toLocaleString()}ກີບ</span>
  <div class="actions">
          <button class="edit-btn">ແກ້ໄຂ</button>
          <button class="delete-btn">ລົບ</button>
  </div>
  `;
  const deleteBtn = li.querySelector('.delete-btn');
  deleteBtn.addEventListener('click', function() {
    if (confirm('ຕ້ອງການລົບລາຍການນີ້ແທ້ບໍ?')) {
      updateTotal(-amount);
      li.remove();

    }

  });

  const editBtn = li.querySelector('.edit-btn');
  editBtn.addEventListener('click', function() {
    const newName = prompt("ແກ້ໄຂຊື່ລາຍການ:", name);
    const newAmount = parseFloat(prompt("ແກ້ໄຂຈຳນວນເງິນ:", amount));

    if (newName && !isNaN(newAmount)) {
      updateTotal(-amount);
      updateTotal(newAmount);

      li.remove();
      addExpense(newName, newAmount);
    }
  });
  expenseList.appendChild(li);
}

const updateTotal = (amount) => {
  totalAmount += amount;
  totalPrice.innerHTML = totalAmount.toLocaleString();


};
