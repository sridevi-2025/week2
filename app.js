// app.js

// --- Registration ---
if (window.location.pathname.includes("register.html")) {
  document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.querySelector('input[type="text"]').value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const password = document.querySelector('input[type="password"]').value.trim();

    if (!username || !email || !password) {
      alert("All fields are required!");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ username, email, password }));
    alert("Registered successfully! Please login.");
    window.location.href = "index.html";
  });
}

// --- Login ---
if (window.location.pathname.includes("index.html")) {
  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.username !== username || user.password !== password) {
      alert("Invalid username or password!");
    } else {
      localStorage.setItem("isLoggedIn", "true");
      alert("Login successful!");
      window.location.href = "catalog.html";
    }
  });
}

// --- Product Catalog ---
if (window.location.pathname.includes("catalog.html")) {
  const products = [
    { id: 1, name: "Product 1", price: 499 },
    { id: 2, name: "Product 2", price: 699 }
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const addButtons = document.querySelectorAll(".btn-success");
    addButtons.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push(products[index]);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert(`${products[index].name} added to cart!`);
      });
    });
  });
}

// --- Shopping Cart ---
if (window.location.pathname.includes("cart.html")) {
  document.addEventListener("DOMContentLoaded", () => {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    const listGroup = document.querySelector(".list-group");
    let total = 0;

    if (listGroup) {
      listGroup.innerHTML = "";

      cartItems.forEach((item, index) => {
        total += item.price;

        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
          ${item.name} - ₹${item.price}
          <button class="btn btn-danger btn-sm remove" data-index="${index}">Remove</button>
        `;
        listGroup.appendChild(li);
      });

      document.querySelector("h4").textContent = `Total: ₹${total}`;

      document.querySelectorAll(".remove").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const index = e.target.getAttribute("data-index");
          cartItems.splice(index, 1);
          localStorage.setItem("cart", JSON.stringify(cartItems));
          location.reload();
        });
      });
    }
  });
}
