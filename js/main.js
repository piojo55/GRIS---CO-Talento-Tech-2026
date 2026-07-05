function renderProducts() {
  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.thumbnail}" alt="Imagen de ${product.title}">
      <div class="product-content">
        <h3>${product.title}</h3>
        <p class="product-description">${product.description}</p>
        <strong class="price">${formatPrice(product.price)}</strong>
        <button class="product-button" type="button" data-id="${product.id}">Agregar al carrito</button>
      </div>
    `;
    productsContainer.appendChild(card);
  });
}

async function loadProducts() {
  if (currentCategoryIndex >= PRODUCT_CATEGORIES.length) {
    productsStatus.textContent = "Ya se mostraron todos los productos disponibles.";
    loadMoreProductsButton.hidden = true;
    return;
  }

  const category = PRODUCT_CATEGORIES[currentCategoryIndex];
  productsStatus.textContent = currentCategoryIndex === 0 ? "Cargando productos..." : "Cargando mas productos...";
  loadMoreProductsButton.disabled = true;

  try {
    const response = await fetch(`${API_URL}${category}`);
    if (!response.ok) throw new Error("No se pudieron cargar los productos.");

    const data = await response.json();
    const newProducts = data.products.filter(
      (product) => !products.some((currentProduct) => currentProduct.id === product.id)
    );

    products = [...products, ...newProducts];
    currentCategoryIndex += 1;
    productsStatus.textContent = "";
    renderProducts();

    if (currentCategoryIndex >= PRODUCT_CATEGORIES.length) {
      loadMoreProductsButton.hidden = true;
      productsStatus.textContent = "Ya se mostraron todos los productos disponibles.";
    }
  } catch (error) {
    productsStatus.textContent = "Hubo un problema al cargar los productos. Intenta nuevamente mas tarde.";
  } finally {
    loadMoreProductsButton.disabled = false;
  }
}

if (productsContainer) {
  productsContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".product-button");
    if (button) addToCart(Number(button.dataset.id));
  });
}

if (loadMoreProductsButton) loadMoreProductsButton.addEventListener("click", loadProducts);

if (cartContainer) {
  cartContainer.addEventListener("input", (event) => {
    if (event.target.classList.contains("quantity-input")) {
      updateQuantity(Number(event.target.dataset.id), Number(event.target.value));
    }
  });

  cartContainer.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove]");
    const clearButton = event.target.closest("#clearCartButton");
    const buyButton = event.target.closest("#buyWhatsAppButton");

    if (removeButton) removeFromCart(Number(removeButton.dataset.remove));
    if (clearButton) clearCart();
    if (buyButton) buyByWhatsApp();
  });
}

if (productsContainer) loadProducts();

renderCart();
updateCartCount();
