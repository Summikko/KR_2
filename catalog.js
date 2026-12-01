for (const item of menu) {
  const card = document.createElement("article");
  card.className = "menu-card";
  const size = document.createElement("small");
  size.textContent = item.size;
  const heading = document.createElement("h3");
  heading.textContent = item.name;
  const description = document.createElement("p");
  description.textContent = item.description;
  const bottom = document.createElement("div");
  bottom.className = "card-bottom";
  const price = document.createElement("strong");
  price.textContent = item.price + " ₽";
  const order = document.createElement("a");
  order.href = "form.html?item=" + encodeURIComponent(item.id);
  order.textContent = "В предзаказ";
  order.setAttribute("aria-label", "В предзаказ: " + item.name);
  bottom.append(price, order);
  card.append(size, heading, description, bottom);
  document.getElementById(item.group + "-list").append(card);
}
