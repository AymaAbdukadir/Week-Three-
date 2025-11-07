
import { saveCart, loadCart } from "./storage.js";

export let Allcarts = loadCart() || [];
let cartCount = document.querySelector(
  ".cart-container .cart-count").textContent = Allcarts.length;

const cartsContainer = document.querySelector(".CartsHtml");
export const totalCart = document.querySelector(".cart-container .cart-count");

export function Carts(productDiv) {
  if (!productDiv) return;

  const cartImage = productDiv.querySelector("img")?.src || "";
  const cartName = productDiv.querySelector(".product-info h4")?.textContent.trim() || "";
 
  const cartPriceRaw = productDiv.querySelector(".price")?.textContent || "0";
  const cartPrice = parseFloat(cartPriceRaw.replace(/[^0-9.]/g, "")) || 0;

  Allcarts.push({ cartImage, cartName, cartPrice });
  cartCount ++ ;
  saveCart(Allcarts);
  renderCarts(); 
}

export function renderCarts() {
  if (!cartsContainer) return;

  cartsContainer.innerHTML = "";

  if (Allcarts.length === 0) {
    cartsContainer.innerHTML = `
  <div class="empty-cart">
    <i class="fas fa-shopping-cart"></i>
    <h2>Your cart is empty</h2>
    <p>Add some products to get started!</p>
    <a href="index.html" class="shop-now-btn">🛒 Shop Now</a>
  </div>
`;;
    if (totalCart) totalCart.textContent = 0;
    return;
  }

  Allcarts.forEach((item) => {
    let quantity = 1; // Default quantity
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");
    cartItem.setAttribute("data-name", item.cartName);

    const price = item.cartPrice; 

    cartItem.innerHTML = `
      <img src="${item.cartImage}" alt="${item.cartName}" />
      <div class="cart-info">
        <p>${item.cartName}</p>
        <span class="item-total">Price : $${(quantity * price).toFixed(2)}</span>
        <span class="item-price">${quantity} x $${price.toFixed(2)}</span>
        <span class="quantity-controls">
          <button class="minus-btn">-</button>
          <span class="quantity">${quantity}</span>
          <button class="plus-btn">+</button>
        </span>
      </div>
      <button class="remove-btn"><i class="fas fa-trash"></i></button>
    `;

    
    const removeBtn = cartItem.querySelector(".remove-btn");
    removeBtn.addEventListener("click", () => {
      removeCart(item.cartName);
    });

  
    const plusBtn = cartItem.querySelector(".plus-btn");
    const minusBtn = cartItem.querySelector(".minus-btn");
    const quantitySpan = cartItem.querySelector(".quantity");
    const itemTotalSpan = cartItem.querySelector(".item-total");
    const itemPriceSpan = cartItem.querySelector(".item-price");

    plusBtn.addEventListener("click", () => {
      quantity++;
      quantitySpan.textContent = quantity;
      itemPriceSpan.textContent = `${quantity} x $${price.toFixed(2)}`;
      itemTotalSpan.textContent = `Price : $${(quantity * price).toFixed(2)}`;
      updateGrandTotal();
    });

    minusBtn.addEventListener("click", () => {
      if (quantity > 1) quantity--;
      quantitySpan.textContent = quantity;
      itemPriceSpan.textContent = `${quantity} x $${price.toFixed(2)}`;
      itemTotalSpan.textContent = `Price : $${(quantity * price).toFixed(2)}`;
      updateGrandTotal();
    });

    cartsContainer.appendChild(cartItem);
  });

  if (totalCart) totalCart.textContent = Allcarts.length;

 
  let totalContainer = document.querySelector(".cart-total");
  if (!totalContainer) {
    totalContainer = document.createElement("div");
    totalContainer.classList.add("cart-total");
    cartsContainer.appendChild(totalContainer);
  }

 
  function updateGrandTotal() {
    let total = 0;
    const cartItems = document.querySelectorAll(".cart-item");
    cartItems.forEach((el) => {
      const itemTotal = el.querySelector(".item-total").textContent.replace(/[^0-9.]/g, "");
      total += parseFloat(itemTotal) || 0;
    });

    let discount = 0;
    if (total > 50) {
      discount = total * 0.1; 
    }

    totalContainer.innerHTML = ` 

      <p>Subtotal: $${total.toFixed(2)}</p>
      ${discount > 0 ? `<p>Discount (10%): -$${discount.toFixed(2)}</p>` : ""}
      <p><strong>Total: $${(total - discount).toFixed(2)}</strong></p>
    `;
  }


  updateGrandTotal();
}

export function removeCart(name) {
  Allcarts = Allcarts.filter((cart) => cart.cartName !== name);
  saveCart(Allcarts);
  renderCarts();
}


window.addEventListener("DOMContentLoaded", () => {
  renderCarts();
});
