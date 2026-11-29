// Food items stored in an array of objects
const foods = [
  { id: 1, name: "Samosa",       price: 15, emoji: "🥟", color: "#f9e0b0" },
  { id: 2, name: "Veg Burger",   price: 40, emoji: "🍔", color: "#fbd0c8" },
  { id: 3, name: "Pizza Slice",  price: 60, emoji: "🍕", color: "#fde7a8" },
  { id: 4, name: "Cold Coffee",  price: 35, emoji: "🥤", color: "#d9c3b0" },
  { id: 5, name: "French Fries", price: 30, emoji: "🍟", color: "#fff1b8" },
  { id: 6, name: "Sandwich",     price: 25, emoji: "🥪", color: "#d5ecc2" }
];

// Cart array: each entry is { id, name, price, qty }
let cart = [];

// Builds an SVG picture (as a data URI) so images work without any files
function makeImage(emoji, color) {
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='150' height='110'>" +
              "<rect width='150' height='110' fill='" + color + "'/>" +
              "<text x='75' y='72' font-size='56' text-anchor='middle'>" + emoji + "</text></svg>";
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

// Shows all food items on the page
function displayFoods() {
  const grid = document.getElementById("foodGrid");
  grid.innerHTML = "";
  foods.forEach(function (food) {
    grid.innerHTML +=
      '<div class="food-card">' +
        '<img src="' + makeImage(food.emoji, food.color) + '" alt="' + food.name + '">' +
        '<h3>' + food.name + '</h3>' +
        '<p>&#8377;' + food.price + '</p>' +
        '<button class="add-btn" onclick="addToCart(' + food.id + ')">Add to Cart</button>' +
      '</div>';
  });
}

// Adds an item to the cart (increases quantity if already present)
function addToCart(id) {
  const food = foods.find(function (f) { return f.id === id; });
  const existing = cart.find(function (c) { return c.id === id; });
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: food.id, name: food.name, price: food.price, qty: 1 });
  }
  updateCart();
}

// Removes one item completely from the cart
function removeFromCart(id) {
  cart = cart.filter(function (c) { return c.id !== id; });
  updateCart();
}

// Removes everything from the cart
function clearCart() {
  cart = [];
  updateCart();
}

// Redraws the cart and recalculates the total bill
function updateCart() {
  const box = document.getElementById("cartItems");
  let total = 0;
  box.innerHTML = "";

  if (cart.length === 0) {
    box.innerHTML = '<p class="empty">Your cart is empty.</p>';
  }

  cart.forEach(function (item) {
    total += item.price * item.qty;
    box.innerHTML +=
      '<div class="cart-item">' +
        '<span>' + item.name + ' x ' + item.qty + ' = &#8377;' + (item.price * item.qty) + '</span>' +
        '<button class="remove-btn" onclick="removeFromCart(' + item.id + ')">Remove</button>' +
      '</div>';
  });

  document.getElementById("totalAmount").textContent = total;
}

// Clear Cart button: attach the click event from JavaScript
document.getElementById("clearBtn").addEventListener("click", clearCart);

// Run when the page loads
displayFoods();
updateCart();
