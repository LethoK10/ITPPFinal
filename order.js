// js/order.js
// CoffeeOrderApp © 2025 Licensed under Apache 2.0

// Helper to read query parameter
function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  }
  
  let selectedCoffee = null;
  
  // Load coffee details by id
  fetch('data/coffees.json')
    .then(r => r.json())
    .then(coffees => {
      const id = getQueryParam('id');
      if (!id) {
        document.getElementById('coffee-card').innerHTML = '<p>No coffee selected. Go back to <a href="index.html">menu</a>.</p>';
        return;
      }
      selectedCoffee = coffees.find(c => String(c.id) === String(id));
      if (!selectedCoffee) {
        document.getElementById('coffee-card').innerHTML = '<p>Coffee not found.</p>';
        return;
      }
      renderCoffee(selectedCoffee);
    })
    .catch(err => {
      console.error(err);
      document.getElementById('coffee-card').innerText = 'Failed to load coffee details.';
    });
  
  function renderCoffee(coffee) {
    const card = document.getElementById('coffee-card');
    card.innerHTML = `
      <img src="images/${coffee.image}" alt="${coffee.name}" class="order-image">
      <div class="order-details">
        <h2>${coffee.name}</h2>
        <p class="price">Price: R${coffee.price}</p>
        <p class="desc">${coffee.description || ''}</p>
      </div>
    `;
  }
  
  // Handle form submit
  function submitOrder(e) {
    e.preventDefault();
    if (!selectedCoffee) {
      alert('No coffee selected.');
      return;
    }
    const address = document.getElementById('address').value.trim();
    const date = document.getElementById('date').value;
    const payment = document.getElementById('payment').value;
  
    if (!address || !date || !payment) {
      alert('Please fill all required fields.');
      return;
    }
  
    // Build order object
    const order = {
      id: Date.now(),
      coffeeId: selectedCoffee.id,
      coffeeName: selectedCoffee.name,
      price: selectedCoffee.price,
      address,
      date,
      paymentMethod: payment
    };
  
    // Simulate payment gateway: we'll pretend to process payment and redirect to confirmation
    simulatePayment(order);
  }
  
  // Mock payment flow
  function simulatePayment(order) {
    // show a simple processing message
    const gateway = document.getElementById('payment-gateway');
    gateway.innerHTML = '<p>Processing payment... (simulated)</p>';
  
    // after 1.2s pretend payment succeeded
    setTimeout(() => {
      // store order in localStorage for the confirm page
      localStorage.setItem('lastOrder', JSON.stringify(order));
      // redirect to confirmation page
      window.location.href = 'confirm.html';
    }, 1200);
  }
  