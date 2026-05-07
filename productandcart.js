const products = [
  { id: 1, name: "Los Angeles Lakers Icon Edition", price: 45000, image: "https://lakersstore.com/cdn/shop/products/JamesIconAuthFront.png?v=1646437453&width=540" },
  { id: 2, name: "Toronto Raptors Icon Edition ", price: 35000, image: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/75f989bc-6e1c-4641-95b9-f5d86ca4d1aa/toronto-raptors-icon-edition-2022-23-dri-fit-nba-swingman-jersey-kSHtP2.png" },
  { id: 3, name: "Detroit Pistons Jerseys", price: 28000, image: "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/6251b22f-b79b-49c5-8771-701680813c25/DET+MNK+DF+SWGMN+JSY+ICN+22.png" },
  { id: 4, name: "LeBron James Shoes", price: 13000, image: "https://www.sneakerfiles.com/wp-content/uploads/2024/10/monopoly-nike-lebron-22-deep-royal-blue-HV5145-400-release-info.jpg" },
  { id: 5, name: "Kobe Bryant Signature Shoes", price: 18000, image: "https://i1.wp.com/sneakerhistory.com/wp-content/uploads/2019/08/kobe-6-grinch-aunthentic.jpg?w=1000&ssl=1" },
  { id: 6, name: "Red and Black Kobe Shoes", price: 12000, image: "https://wallpapercave.com/wp/wp9038770.jpg" }
];

let cart = [];
 
 
const productContainer = document.getElementById("products");
products.forEach(p => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${p.image}" alt="${p.name}" width="120" height="120">
    <h3>${p.name}</h3>
    <p>₱${p.price.toLocaleString()}</p>
    <button id="add-${p.id}">Add to Cart</button>
  `;
  productContainer.appendChild(card);

  document.getElementById(`add-${p.id}`).addEventListener("click", () => addToCart(p));
});

function addToCart(product) {
  const item = cart.find(i => i.id === product.id);
  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    count += item.quantity;

    const div = document.createElement("div");
    div.innerHTML = `
      ${item.name} - $${item.price} × ${item.quantity} = $${subtotal}
      <button onclick="increase(${item.id})">+</button>
      <button onclick="decrease(${item.id})">-</button>
      <button onclick="removeItem(${item.id})">Remove</button>
    `;
    cartItems.appendChild(div);
  });

  document.getElementById("cart-total").textContent = `Total: $${total}`;
  document.getElementById("cart-count").textContent = count;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  }
}

function increase(id) {
  const item = cart.find(i => i.id === id);
  item.quantity++;
  renderCart();
}

function decrease(id) {
  const item = cart.find(i => i.id === id);
  if (item.quantity > 1) item.quantity--;
  else removeItem(id);
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

document.getElementById("clear-cart").addEventListener("click", () => {
  cart = [];
  renderCart();
});

document.getElementById("checkout").addEventListener("click", () => {
  alert("Checkout complete! (Simulation)");
});