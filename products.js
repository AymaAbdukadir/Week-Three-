export const products = [
  {
    name: "Carrot",
    description: "Bright, crunchy, and full of sweetness",
    price: 5.2,
    image: "assets/carot.png",
    category: "Vegetable",
  },
  {
    name: "Banana",
    description: "A soft, sweet fruit with a yellow peel.",
    price: 6.5,
    image: "assets/Bannana.png",
    category: "Fruit",
  },
  {
    name: "Blueberry",
    description: "Small, round, dark-blue fruit",
    price: 3.0,
    image: "assets/Blueberry.png",
    category: "Fruit",
  },
  {
    name: "Pineapple",
    description: "A tropical fruit with a spiky outer",
    price: 4.0,
    image: "assets/Pineapple.png",
    category: "Fruit",
  },
  {
    name: "Bell Pepper",
    description: "Crisp, sweet vegetables",
    price: 2.0,
    image: "assets/Bell Pepper.png",
    category: "Vegetable",
  },
  {
    name: "Watermelon",
    description: "Cool juicy and super refreshing",
    price: 3.0,
    image: "assets/watemelon.png",
    category: "Fruit",
  },
  {
    name: "Lemon",
    description: "Fresh and tangy",
    price: 4.89,
    image: "assets/lemon.png",
    category: "Fruit",
  },
  {
    name: "Broccoli",
    description: "Tiny green trees full of nutrients",
    price: 5.5,
    image: "assets/Broccoli.png",
    category: "Vegetable",
  },
  {
    name: "Beetroot",
    description: "Deep purple, sweet, and earthy",
    price: 9.0,
    image: "assets/Beetroot.png",
    category: "Vegetable",
  },
  {
    name: "Apple",
    description: "A sweet, crisp fruit that comes in red",
    price: 5.89,
    image: "assets/Red Apple.png",
    category: "Fruit",
  },
];


export function productCard(product) {
  let div = document.createElement("div");
  div.classList.add("product");
  let img = document.createElement("img");
  img.src = product.image;

  let productInfo = document.createElement("div");
  productInfo.classList.add("product-info");
  let h4 = document.createElement("h4");
  h4.textContent = product.name;
  let p = document.createElement("p");
  p.textContent = product.description;
  let price = document.createElement("p");
  price.classList.add("price");
  price.textContent = `$ ${product.price}`;
  let productcategory = document.createElement("span");
  productcategory.classList.add("product-category");
  productcategory.textContent = product.category;
  let categName = document.createElement("span");
  categName.classList.add("product-name-categ");

  let addToCartBtn = document.createElement("button");

  addToCartBtn.classList.add("addToCartBtn");
  addToCartBtn.textContent = "Add To cart";
  
  addToCartBtn.innerHTML += ` <i class="fa-solid  fa-cart-shopping"></i>`;
  let i = document.createElement("i");
  i.className = "fa-regular fa-heart";

  categName.appendChild(h4);
  categName.appendChild(productcategory);
  productInfo.appendChild(categName);
  productInfo.appendChild(p);
  productInfo.appendChild(price);
  productInfo.appendChild(addToCartBtn);

  div.appendChild(img);
  div.appendChild(productInfo);
  div.appendChild(i);

  return div;
}









 