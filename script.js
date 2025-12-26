function addToCart(productName) {
  const cart = document.getElementById("cartItems");
  const item = document.createElement("li");
  item.textContent = productName;
  cart.appendChild(item);
}