// js/menu.js
// CoffeeOrderApp © 2025 Licensed under Apache 2.0

// Fetch coffee data and render cards
fetch('data/coffees.json')
  .then(response => response.json())
  .then(coffees => {
    const menu = document.getElementById('coffee-menu');
    coffees.forEach(coffee => {
      const card = document.createElement('article');
      card.className = 'coffee-item';
      // clicking image navigates to order.html?id=coffee.id
      card.innerHTML = `
        <a href="order.html?id=${encodeURIComponent(coffee.id)}" class="image-link">
          <img src="images/${coffee.image}" alt="${coffee.name}">
        </a>
        <div class="coffee-info">
          <h3>${coffee.name}</h3>
          <p class="price">R${coffee.price}</p>
          <p class="desc">${coffee.description || ''}</p>
          <a href="order.html?id=${encodeURIComponent(coffee.id)}" class="order-btn">Order</a>
        </div>
      `;
      menu.appendChild(card);
    });
  })
  .catch(err => {
    document.getElementById('coffee-menu').innerText = 'Failed to load menu.';
    console.error(err);
  });
