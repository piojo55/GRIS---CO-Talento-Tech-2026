const PRODUCT_CATEGORIES = ["mens-shirts", "mens-shoes", "mens-watches", "sunglasses"];
const API_URL = "https://dummyjson.com/products/category/";
const CART_KEY = "entregaFinalCart";
const CART_SESSION_KEY = "grisCoCartSessionStarted";
const WHATSAPP_NUMBER = "5491156432653";

const productsContainer = document.getElementById("productsContainer");
const productsStatus = document.getElementById("productsStatus");
const loadMoreProductsButton = document.getElementById("loadMoreProducts");
const cartContainer = document.getElementById("cartContainer");
const cartCount = document.getElementById("cartCount");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

let products = [];
let cart = getInitialCart();
let currentCategoryIndex = 0;

function getInitialCart() {
  const isCatalogPage = Boolean(productsContainer);
  const sessionStarted = sessionStorage.getItem(CART_SESSION_KEY) === "true";

  if (isCatalogPage && !sessionStarted) {
    localStorage.removeItem(CART_KEY);
    sessionStorage.setItem(CART_SESSION_KEY, "true");
    return [];
  }

  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}

function updateCartCount() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  if (cartCount) cartCount.textContent = totalItems;
}
