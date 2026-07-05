function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  const existingProduct = cart.find((item) => item.id === productId);
  if (!product) return;

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, image: product.thumbnail, quantity: 1 });
  }

  saveCart();
  updateCartCount();
}

function updateQuantity(productId, quantity) {
  const product = cart.find((item) => item.id === productId);
  if (!product) return;

  product.quantity = quantity;
  if (product.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  renderCart();
  updateCartCount();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
  updateCartCount();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
  updateCartCount();
}

function showOrderReceivedMessage() {
  if (!cartContainer) return;
  cartContainer.innerHTML = `
    <div class="order-message" role="status">
      <h2>Hemos recibido tu pedido</h2>
      <p>Te contactaremos por WhatsApp para confirmar los detalles de la compra.</p>
    </div>
  `;
}

function renderCart() {
  if (!cartContainer) return;

  if (cart.length === 0) {
    cartContainer.innerHTML = '<p class="cart-empty">Tu carrito esta vacio.</p>';
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartContainer.innerHTML = `
    <table class="cart-table">
      <thead>
        <tr>
          <th>Producto</th>
          <th>Precio</th>
          <th>Cantidad</th>
          <th>Total</th>
          <th>Accion</th>
        </tr>
      </thead>
      <tbody>
        ${cart.map((item) => `
          <tr>
            <td>${item.title}</td>
            <td>${formatPrice(item.price)}</td>
            <td>
              <label class="visually-hidden" for="quantity-${item.id}">Cantidad de ${item.title}</label>
              <input id="quantity-${item.id}" class="quantity-input" type="number" min="1" value="${item.quantity}" data-id="${item.id}">
            </td>
            <td>${formatPrice(item.price * item.quantity)}</td>
            <td><button class="cart-button danger-button" type="button" data-remove="${item.id}">Eliminar</button></td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    <div class="cart-actions">
      <p class="cart-total">Total: ${formatPrice(total)}</p>
      <div class="cart-buttons">
        <button id="buyWhatsAppButton" class="cart-button whatsapp-button" type="button">Enviar pedido</button>
        <button id="clearCartButton" class="cart-button danger-button" type="button">Vaciar carrito</button>
      </div>
    </div>
  `;
}

function createWhatsAppMessage() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const productsText = cart
    .map((item) => `- ${item.title} x${item.quantity}: ${formatPrice(item.price * item.quantity)}`)
    .join("\n");

  return `Hola! Quiero comprar estos productos:\n\n${productsText}\n\nTotal: ${formatPrice(total)}`;
}

function buyByWhatsApp() {
  if (cart.length === 0) return;

  const message = encodeURIComponent(createWhatsAppMessage());
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
    : `https://wa.me/?text=${message}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  cart = [];
  saveCart();
  updateCartCount();
  showOrderReceivedMessage();
}
