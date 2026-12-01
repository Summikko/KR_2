const form = document.querySelector("form");
const product = form.elements.menu_item;
const quantity = form.elements.quantity;
for (const item of menu) {
  product.add(new Option(item.name, item.name));
}
const requestedId = new URLSearchParams(location.search).get("item");
const initial = menu.find(item => item.id === requestedId) || menu[0];
product.value = initial.name;

function updateReceipt() {
  const item = menu.find(entry => entry.name === product.value);
  const count = quantity.valueAsNumber;
  document.querySelector("#receipt-item").textContent = item.name + " · " + item.size;
  document.querySelector("#receipt-count").textContent = quantity.validity.valid && count > 0
    ? count + " × " + item.price + " ₽" : "Укажи количество от 1 до 12";
  document.querySelector("#receipt-serving").textContent = form.elements.serving.value;
  const total = quantity.validity.valid && count > 0 ? item.price * count : null;
  document.querySelector("#total").textContent = total === null ? "—" : total + " ₽";
  form.elements.total_rub.value = total === null ? "" : String(total);
}
form.addEventListener("input", updateReceipt);
form.addEventListener("change", updateReceipt);
updateReceipt();
