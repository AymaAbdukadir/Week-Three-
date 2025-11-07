import { products, productCard } from "./products.js";
import { Carts, renderCarts, totalCart, Allcarts } from "./cart.js";
import { loadCart , saveCart } from "./storage.js";

const menubar = document.querySelector(".fa-bars");
const nav = document.querySelector(".nav");
const icons = document.querySelector(" .nav .icons ");
const form = document.querySelector("form");
const sumbitBtn = document.querySelector(".Sumbit");
const firstName = document.querySelector(".first-name");
const LastName = document.querySelector(".last-name");
const Email = document.querySelector(".email");
const cartCountEl = document.querySelector(".cart-container .cart-count");
cartCountEl.textContent = Allcarts.length;


let input = document.getElementById("product-name");

menubar.addEventListener("click", (e) => {
  if (e.target.className.includes("fa-bars")) {
    e.target.className = "fa-solid fa-x";
    nav.style.display = "flex";
    icons.style.display = "flex";
  } else {
    e.target.className = "fa-solid fa-bars";
    nav.style.display = "none";
    icons.style.display = "none";
  }
});

// form Validation

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (firstName.value === "" || LastName.value === " " || Email.value === "") {
    alert("Please fill in all fields before submitting! ");
  } else {
    Toastify({
      text: "✅ Form sent successfully!",
      duration: 3000,
      close: true,
      gravity: "top",
      position: "right",
      backgroundColor: "linear-gradient(to right, #228b22, #ffc328)",
    }).showToast();
   
  }
});

// Task 2 seacrh products by their name / category or the price

let Top_products = document.querySelector(".Top-products");

products.map((product) => {
  Top_products.appendChild(productCard(product));
});

console.log(products);

function search(name) {
  Top_products.innerHTML = "";

  const result = products.filter((product) => {
    if (product.name.toLowerCase().includes(name)) {
      return Top_products.appendChild(productCard(product));
    }
  });
  console.log(result);
  if (result.length === 0) {
    Top_products.innerHTML =
      "<h1> there is no  product found with that name </h1>";
  }
}

// search by product name

input.addEventListener("change", () => {
  let searchValue = input.value.trim().toLowerCase();
  search(searchValue);
  input.value = "";
});

// search by category

let fruitsBtn = document.querySelector(".fruits");
let vegetablesBtn = document.querySelector(".vegetables");

fruitsBtn.addEventListener("click", () => {
  Top_products.innerHTML = "";

  products.map((product) => {
    if (product.category == "Fruit") {
      Top_products.appendChild(productCard(product));
    }
  });
});

vegetablesBtn.addEventListener("click", () => {
  Top_products.innerHTML = "";
  input.value = "";

  products.map((product) => {
    if (product.category == "Vegetable") {
      Top_products.appendChild(productCard(product));
    }
  });
});

// filter by price

let priceInput = document.getElementById("price");

priceInput.addEventListener("input", () => {
  Top_products.innerHTML = "";
  let selectedprice = priceInput.value;
  products.filter((product) => {
    if (product.price < selectedprice) {
      Top_products.appendChild(productCard(product));
    }
  });
});

let addToCartBtn = document.querySelectorAll(".addToCartBtn");
let cart = document.querySelectorAll(".fa-cart-shopping");

addToCartBtn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const productAdded = e.target.parentElement.parentElement;
    Carts(productAdded);
    cartCountEl.textContent = Allcarts.length;
    
    Toastify({
      text: "✅ product add successfully!",
      duration: 3000,
      close: true,
      gravity: "top",
      position: "right",
      backgroundColor: "linear-gradient(to right, #228b22, #ffc328)",
    }).showToast();
     
  });
  
});

export function removeCart(name) {
  const updatedCarts = Allcarts.filter((cart) => cart.cartName !== name);
  console.log(updatedCarts)

  
  saveCart(updatedCarts)
    const itemElement = document.querySelector(`[data-name="${name}"]`);
  if (itemElement) {
    itemElement.remove(); 
  }

}

