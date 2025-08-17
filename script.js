async function loadMenu() {
  let res = await fetch("/api/menu");
  let menu = await res.json();

  let menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";

  menu.forEach(item => {
    let div = document.createElement("div");
    div.className = "menu-item";
    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>Price: $${item.price}</p>
      <button onclick="addToCart('${item.name}')">Add to Cart</button>
    `;
    menuDiv.appendChild(div);
  });
}

let cart = [];

function addToCart(item) {
  cart.push(item);
  alert(item + " added to cart!");
}

document.getElementById("viewCart").addEventListener("click", () => {
  document.getElementById("cart").innerHTML = "Cart: " + cart.join(", ");
});

loadMenu();