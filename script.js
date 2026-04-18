/* SEARCH + I18N */
const PRODUCT_CATALOG = [
  { url: "seccion/shop_camaron.html", es: "Dumplings de Camarón", en: "Shrimp Dumplings" },
  { url: "seccion/shop_res.html", es: "Dumplings de Carne de Res", en: "Beef Dumplings" },
  { url: "seccion/shop_cerdo.html", es: "Dumplings de Cerdo", en: "Pork Dumplings" },
  { url: "seccion/shop_veganos.html", es: "Dumplings Veganos", en: "Vegan Dumplings" },
  { url: "seccion/shop_pollo.html", es: "Dumplings de Pollo", en: "Chicken Dumplings" },
  { url: "seccion/shop_picantes.html", es: "Dumplings Picantes", en: "Spicy Dumplings" },
  { url: "seccion/shop_mixtos.html", es: "Dumplings Mixtos", en: "Mixed Dumplings" },
  { url: "seccion/shop_caldo.html", es: "Dumplings en Caldo", en: "Dumplings in Broth" }
];

const I18N_TEXT = {
  es: {
    nav_menu: "MENÚ",
    nav_map: "MAPA Y LOCAL",
    nav_order: "ORDENAR",
    lang_label: "Idioma",
    search_placeholder: "Buscar dumplings...",
    hero_subtitle: "El rey de los dumplings",
    hero_location: "Huimanguillo, Tabasco",
    about_title: "¿Quiénes Somos?",
    about_text:
      "En Dumpling Wong somos un equipo apasionado por compartir el auténtico sabor de los dumplings con nuestra comunidad. Combinamos recetas tradicionales con ingredientes frescos para crear platillos llenos de sabor, calidad y calidez en cada orden. Nuestro objetivo es que cada visita se sienta como una experiencia deliciosa, cercana y memorable.",
    menu_title: "Nuestro Menú",
    testimonials_kicker: "Lo que dice la gente",
    testimonials_title: "Testimonios de nuestros clientes",
    testimonials_intro: "Opiniones reales de clientes que ya probaron nuestros dumplings favoritos.",
    card_camaron: "Dumplings de Camarón",
    card_res: "Dumplings de res",
    card_cerdo: "Dumplings de cerdo",
    card_veganos: "Dumplings Veganos",
    card_pollo: "Dumplings de Pollo",
    card_picantes: "Dumplings picantes",
    card_mixtos: "Dumplings mixtos",
    card_caldo: "Dumplings en caldo",
    footer_location: "Ubicación: Carretera Cárdenas-Huimanguillo, 86556, Cárdenas, Tab.",
    footer_phone: "Teléfono: +52 998 100 4619",
    footer_email: "Correo: contacto@dumplingwong.com",
    footer_contact: "Contáctanos",
    footer_name_placeholder: "Tu nombre",
    footer_email_placeholder: "Tu correo",
    footer_message_placeholder: "Tu mensaje",
    footer_send: "Enviar",
    footer_copy: "© 2026 Dumpling Wong. Todos los derechos reservados.",
    footer_terms: "Condiciones de uso",
    footer_privacy: "Políticas de privacidad",
    widget_title: "Info en Tiempo Real",
    widget_hour: "Hora:",
    widget_day: "Día:",
    widget_season: "Época:",
    widget_zone: "Zona geográfica:",
    shop_desc_title: "Descripción del platillo",
    shop_shipping_free: "Envío gratis disponible",
    shop_quantity: "Cantidad:",
    shop_shipping_method: "Método de envío",
    shop_shipping_standard: "Envío estándar (Gratis)",
    shop_shipping_express: "Envío express (+$50)",
    shop_billing_title: "Información de facturación y envío",
    shop_billing_intro: "Completa tus datos para preparar la entrega y la confirmación de compra.",
    shop_field_full_name: "Nombre completo",
    shop_field_email: "Correo electrónico",
    shop_field_phone: "Teléfono",
    shop_field_address: "Dirección de entrega",
    shop_field_city: "Ciudad y estado",
    shop_field_zip: "Código postal",
    shop_total: "Total:",
    shop_buy_now: "Comprar ahora",
    shop_add_to_cart: "Agregar al carrito",
    shop_cart_title: "Tu carrito",
    shop_checkout: "Proceder al pago",
    shop_payment_title: "Finalizar compra",
    shop_card_name_placeholder: "Nombre completo",
    shop_card_number_placeholder: "Número de tarjeta",
    shop_card_date_placeholder: "MM/AA",
    shop_card_cvv_placeholder: "CVV",
    shop_payment_note: "La confirmación de compra se preparará con el correo que capturaste.",
    shop_pay: "Pagar",
    shop_cancel: "Cancelar",
    toast_added: "Producto agregado al carrito",
    validation_order_info: "Completa la información de facturación y envío",
    validation_email: "Escribe un correo electrónico válido",
    validation_required: "Completa todos los campos obligatorios",
    validation_no_card: "No se encontró el campo de tarjeta",
    validation_card_digits: "La tarjeta debe tener entre 13 y 19 dígitos",
    validation_date_format: "La fecha debe tener formato MM/AA",
    validation_cvv: "El CVV debe tener 3 o 4 dígitos",
    payment_success: "Pago exitoso",
    email_confirmation_ready: "Se abrió la confirmación de compra por email",
    tracking_generated: "Compra generada:",
    map_title: "Ubicación - Dumpling Wong",
    map_back: "← Volver al inicio"
  },
  en: {
    nav_menu: "MENU",
    nav_map: "MAP & LOCATION",
    nav_order: "ORDER",
    lang_label: "Language",
    search_placeholder: "Search dumplings...",
    hero_subtitle: "The king of dumplings",
    hero_location: "Huimanguillo, Tabasco",
    about_title: "Who We Are",
    about_text:
      "At Dumpling Wong, we are a team passionate about sharing the authentic flavor of dumplings with our community. We combine traditional recipes with fresh ingredients to create dishes full of flavor, quality, and warmth in every order. Our goal is for every visit to feel delicious, close, and memorable.",
    menu_title: "Our Menu",
    testimonials_kicker: "What people are saying",
    testimonials_title: "Customer testimonials",
    testimonials_intro: "Real opinions from customers who already tried our favorite dumplings.",
    card_camaron: "Shrimp Dumplings",
    card_res: "Beef Dumplings",
    card_cerdo: "Pork Dumplings",
    card_veganos: "Vegan Dumplings",
    card_pollo: "Chicken Dumplings",
    card_picantes: "Spicy Dumplings",
    card_mixtos: "Mixed Dumplings",
    card_caldo: "Dumplings in Broth",
    footer_location: "Location: Carretera Cárdenas-Huimanguillo, 86556, Cárdenas, Tab.",
    footer_phone: "Phone: +52 998 100 4619",
    footer_email: "Email: contacto@dumplingwong.com",
    footer_contact: "Contact Us",
    footer_name_placeholder: "Your name",
    footer_email_placeholder: "Your email",
    footer_message_placeholder: "Your message",
    footer_send: "Send",
    footer_copy: "© 2026 Dumpling Wong. All rights reserved.",
    footer_terms: "Terms of Use",
    footer_privacy: "Privacy Policy",
    widget_title: "Real-Time Info",
    widget_hour: "Time:",
    widget_day: "Day:",
    widget_season: "Season:",
    widget_zone: "Geographic zone:",
    shop_desc_title: "Dish description",
    shop_shipping_free: "Free shipping available",
    shop_quantity: "Quantity:",
    shop_shipping_method: "Shipping method",
    shop_shipping_standard: "Standard shipping (Free)",
    shop_shipping_express: "Express shipping (+$50)",
    shop_billing_title: "Billing and shipping information",
    shop_billing_intro: "Complete your details so we can prepare delivery and your order confirmation.",
    shop_field_full_name: "Full name",
    shop_field_email: "Email address",
    shop_field_phone: "Phone number",
    shop_field_address: "Delivery address",
    shop_field_city: "City and state",
    shop_field_zip: "ZIP code",
    shop_total: "Total:",
    shop_buy_now: "Buy now",
    shop_add_to_cart: "Add to cart",
    shop_cart_title: "Your cart",
    shop_checkout: "Proceed to checkout",
    shop_payment_title: "Complete purchase",
    shop_card_name_placeholder: "Full name",
    shop_card_number_placeholder: "Card number",
    shop_card_date_placeholder: "MM/YY",
    shop_card_cvv_placeholder: "CVV",
    shop_payment_note: "Your purchase confirmation will be prepared using the email you entered.",
    shop_pay: "Pay",
    shop_cancel: "Cancel",
    toast_added: "Product added to cart",
    validation_order_info: "Complete the billing and shipping information",
    validation_email: "Enter a valid email address",
    validation_required: "Complete all required fields",
    validation_no_card: "Card field not found",
    validation_card_digits: "Card number must contain 13 to 19 digits",
    validation_date_format: "Date must use MM/YY format",
    validation_cvv: "CVV must contain 3 or 4 digits",
    payment_success: "Payment successful",
    email_confirmation_ready: "The purchase confirmation email was prepared",
    tracking_generated: "Order created:",
    map_title: "Location - Dumpling Wong",
    map_back: "← Back to home"
  }
};

let currentLanguage = localStorage.getItem("siteLanguage") || "es";

function getLocalizedProducts() {
  return PRODUCT_CATALOG.map((item) => ({
    name: item[currentLanguage] || item.es,
    url: item.url
  }));
}

function getTranslation(key) {
  const dictionary = I18N_TEXT[currentLanguage] || I18N_TEXT.es;
  return dictionary[key] || I18N_TEXT.es[key] || "";
}

function applyLanguage(lang) {
  const selectedLang = I18N_TEXT[lang] ? lang : "es";
  currentLanguage = selectedLang;
  localStorage.setItem("siteLanguage", selectedLang);

  const dict = I18N_TEXT[selectedLang];
  document.documentElement.lang = selectedLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-es], [data-i18n-en]").forEach((el) => {
    const value = el.getAttribute(`data-i18n-${selectedLang}`) || el.getAttribute("data-i18n-es");
    if (value !== null) {
      el.textContent = value;
    }
  });

  document
    .querySelectorAll("[data-i18n-placeholder-es], [data-i18n-placeholder-en]")
    .forEach((el) => {
      const value =
        el.getAttribute(`data-i18n-placeholder-${selectedLang}`) ||
        el.getAttribute("data-i18n-placeholder-es");
      if (value !== null) {
        el.placeholder = value;
      }
    });

  document.querySelectorAll("[data-i18n-title-es], [data-i18n-title-en]").forEach((el) => {
    const value =
      el.getAttribute(`data-i18n-title-${selectedLang}`) || el.getAttribute("data-i18n-title-es");
    if (value !== null) {
      el.textContent = value;
    }
  });

  const selector = document.getElementById("languageSelect");
  if (selector) {
    selector.value = selectedLang;
  }

  const suggestions = document.getElementById("suggestions");
  if (suggestions) {
    suggestions.style.display = "none";
  }
}

function goToProduct(product) {
  if (!product || !product.url) return;
  window.location.href = product.url;
}

function filterProducts() {
  const input = document.getElementById("searchInput");
  const suggestions = document.getElementById("suggestions");
  if (!input || !suggestions) return;
  const value = input.value.toLowerCase();

  suggestions.innerHTML = "";

  if (!value) {
    suggestions.style.display = "none";
    return;
  }
  const products = getLocalizedProducts();

  products
    .filter((p) => p.name.toLowerCase().includes(value))
    .forEach((product) => {
      const li = document.createElement("li");
      li.textContent = product.name;
      li.onclick = () => {
        input.value = product.name;
        suggestions.style.display = "none";
        goToProduct(product);
      };
      suggestions.appendChild(li);
    });

  suggestions.style.display = "block";
}

function setupSearchNavigation() {
  const input = document.getElementById("searchInput");
  const suggestions = document.getElementById("suggestions");

  if (!input || !suggestions) return;

  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();

    const value = input.value.trim().toLowerCase();
    if (!value) return;

    const products = getLocalizedProducts();
    const exactMatch = products.find((product) => product.name.toLowerCase() === value);
    if (exactMatch && exactMatch.url) {
      goToProduct(exactMatch);
      return;
    }

    const firstSuggestion = products.find((product) => product.name.toLowerCase().includes(value));
    if (firstSuggestion && firstSuggestion.url) {
      goToProduct(firstSuggestion);
      return;
    }

    suggestions.style.display = "none";
  });
}

function setupLanguageSwitcher() {
  const selector = document.getElementById("languageSelect");
  if (selector) {
    selector.addEventListener("change", (event) => {
      const selected = event.target.value;
      applyLanguage(selected);
    });
  }

  applyLanguage(currentLanguage);
}
/* CAROUSEL (3 visibles) */
let currentIndex = 0;

function getVisibleCards() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function updateCarousel() {
  const cards = document.querySelector(".cards");
  const card = document.querySelector(".card");
  if (!cards || !card) return;

  const styles = window.getComputedStyle(cards);
  const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
  const totalCards = document.querySelectorAll(".card").length;
  const visibleCards = getVisibleCards();
  const maxIndex = Math.max(0, totalCards - visibleCards);

  currentIndex = Math.min(currentIndex, maxIndex);

  const cardWidth = card.offsetWidth + gap;
  cards.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

function nextSlide() {
  const totalCards = document.querySelectorAll(".card").length;
  const visibleCards = getVisibleCards();
  const maxIndex = Math.max(0, totalCards - visibleCards);

  if (currentIndex < maxIndex) {
    currentIndex++;
    updateCarousel();
  }
}

function prevSlide() {
  if (currentIndex > 0) {
    currentIndex--;
    updateCarousel();
  }
}

/* HERO SLIDER */
const heroImages = [
  "img/portada.jpg",
  "img/portada2.jpg"
];

let heroIndex = 0;

function updateHero() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  hero.style.backgroundImage = `url("${heroImages[heroIndex]}")`;
}

function nextHero() {
  heroIndex = (heroIndex + 1) % heroImages.length;
  updateHero();
}

function prevHero() {
  heroIndex = (heroIndex - 1 + heroImages.length) % heroImages.length;
  updateHero();
}

updateHero();

window.prevHero = prevHero;
window.nextHero = nextHero;


let cart = [];
let basePrice = 149;
let quantity = 1;

function updateTotal() {
  const quantityEl = document.getElementById("quantity");
  const shippingEl = document.getElementById("shippingSelect");
  const totalEl = document.getElementById("total");
  const priceEl = document.getElementById("price");

  if (!quantityEl || !shippingEl || !totalEl || !priceEl) return;

  const shippingCost = Number(shippingEl.value) || 0;
  const total = basePrice * quantity + shippingCost;

  quantityEl.textContent = quantity;
  totalEl.textContent = "$" + total;
  priceEl.textContent = "$" + basePrice;
}

function changeQty(delta) {
  quantity = Math.max(1, quantity + delta);
  updateTotal();
}

function addToCart() {
  const shippingEl = document.getElementById("shippingSelect");
  const shippingCost = shippingEl ? Number(shippingEl.value) || 0 : 0;
  const itemPrice = basePrice * quantity + shippingCost;
  const body = document.body;
  const itemName =
    body.getAttribute(`data-product-name-${currentLanguage}`) ||
    body.getAttribute("data-product-name-es") ||
    "Dumplings";

  cart.push({
    name: itemName,
    price: itemPrice
  });

  updateCart();
  showToast(getTranslation("toast_added"));
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  if (!cartItems || !cartCount || !cartTotal) return;

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    cartItems.innerHTML += `
      <div style="margin-bottom:15px;">
        ${item.name} - $${item.price}
        <button onclick="removeItem(${index})">x</button>
      </div>
    `;
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = "$" + total;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function toggleCart() {
  const panel = document.getElementById("cartPanel");
  if (!panel) return;
  panel.classList.toggle("active");
}

// ===================
// PAGO
// ===================

function openPayment() {
  if (!validateOrderDetails()) return;
  const modal = document.querySelector(".payment-modal");
  if (!modal) return;
  modal.style.display = "flex";
}

function closePayment() {
  document.querySelectorAll(".payment-modal").forEach((modal) => {
    modal.style.display = "none";
  });
}

function getActivePaymentModal() {
  const modals = Array.from(document.querySelectorAll(".payment-modal"));
  const active = modals.find((modal) => window.getComputedStyle(modal).display !== "none");
  return active || modals[0] || null;
}

function getCardNumberInput(modal) {
  if (!modal) return null;
  return (
    modal.querySelector("#cardNumber") ||
    Array.from(modal.querySelectorAll("input")).find((input) =>
      /tarjeta|card/i.test(input.placeholder || "")
    ) ||
    null
  );
}

function validateRequiredPaymentFields(modal) {
  if (!modal) return false;

  const inputs = Array.from(modal.querySelectorAll(".payment-content input"));
  for (const input of inputs) {
    if (!input.value.trim()) {
      showToast(getTranslation("validation_required"));
      input.focus();
      return false;
    }
  }

  return true;
}

function getOrderInfo() {
  return {
    name: document.getElementById("billingName"),
    email: document.getElementById("billingEmail"),
    phone: document.getElementById("billingPhone"),
    address: document.getElementById("shippingAddress"),
    city: document.getElementById("shippingCity"),
    zip: document.getElementById("shippingZip")
  };
}

function isValidEmail(value) {
  const cleaned = (value || "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);
}

function validateOrderDetails() {
  const fields = getOrderInfo();
  const requiredFields = [
    fields.name,
    fields.email,
    fields.phone,
    fields.address,
    fields.city,
    fields.zip
  ].filter(Boolean);

  if (!requiredFields.length) return true;

  for (const field of requiredFields) {
    if (!field.value.trim()) {
      showToast(getTranslation("validation_order_info"));
      field.focus();
      return false;
    }
  }

  if (fields.email && !isValidEmail(fields.email.value)) {
    showToast(getTranslation("validation_email"));
    fields.email.focus();
    return false;
  }

  return true;
}

function getSelectedShippingLabel() {
  const shippingEl = document.getElementById("shippingSelect");
  if (!shippingEl) return "";
  const option = shippingEl.options[shippingEl.selectedIndex];
  return option ? option.textContent.trim() : "";
}

function generateTracking() {
  return "DW" + Math.floor(Math.random() * 1000000);
}

function sendEmailConfirmation(tracking) {
  const fields = getOrderInfo();
  const email = fields.email ? fields.email.value.trim() : "";
  if (!email) return;

  const body = document.body;
  const itemName =
    body.getAttribute(`data-product-name-${currentLanguage}`) ||
    body.getAttribute("data-product-name-es") ||
    "Dumplings";
  const shippingLabel = getSelectedShippingLabel();
  const totalText = document.getElementById("total")?.textContent || `$${basePrice * quantity}`;
  const subject =
    currentLanguage === "en"
      ? `Order confirmation ${tracking} - Dumpling Wong`
      : `Confirmacion de compra ${tracking} - Dumpling Wong`;
  const lines =
    currentLanguage === "en"
      ? [
          `Hello ${fields.name?.value.trim() || ""},`,
          "",
          "This is your Dumpling Wong purchase confirmation.",
          `Tracking code: ${tracking}`,
          `Product: ${itemName}`,
          `Quantity: ${quantity}`,
          `Shipping method: ${shippingLabel}`,
          `Total: ${totalText}`,
          `Delivery address: ${fields.address?.value.trim() || ""}, ${fields.city?.value.trim() || ""}, ${fields.zip?.value.trim() || ""}`,
          `Phone: ${fields.phone?.value.trim() || ""}`,
          "",
          "Thank you for your order."
        ]
      : [
          `Hola ${fields.name?.value.trim() || ""},`,
          "",
          "Esta es tu confirmacion de compra de Dumpling Wong.",
          `Codigo de seguimiento: ${tracking}`,
          `Producto: ${itemName}`,
          `Cantidad: ${quantity}`,
          `Metodo de envio: ${shippingLabel}`,
          `Total: ${totalText}`,
          `Direccion de entrega: ${fields.address?.value.trim() || ""}, ${fields.city?.value.trim() || ""}, ${fields.zip?.value.trim() || ""}`,
          `Telefono: ${fields.phone?.value.trim() || ""}`,
          "",
          "Gracias por tu compra."
        ];

  const mailto = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  const link = document.createElement("a");
  link.href = mailto;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function downloadShippingReceipt() {
  const link = document.createElement("a");
  link.href = "documentos/comprobante_envio_dumplings.pdf";
  link.download = "comprobante_envio_dumplings.pdf";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function validatePayment() {
  const modal = getActivePaymentModal();
  if (!validateOrderDetails()) return;
  if (!validateRequiredPaymentFields(modal)) return;

  const cardInput = getCardNumberInput(modal);
  if (!cardInput) {
    showToast(getTranslation("validation_no_card"));
    return;
  }

  const dateInput = modal.querySelector("#cardDate");
  const cvvInput = modal.querySelector("#cardCVV");
  const number = sanitizeCardNumber(cardInput.value);

  if (!isValidCardNumber(number)) {
    showToast(getTranslation("validation_card_digits"));
    cardInput.focus();
    return;
  }

  if (dateInput && !isValidExpiryDate(dateInput.value)) {
    showToast(getTranslation("validation_date_format"));
    dateInput.focus();
    return;
  }

  if (cvvInput && !isValidCvv(cvvInput.value)) {
    showToast(getTranslation("validation_cvv"));
    cvvInput.focus();
    return;
  }

  const tracking = generateTracking();
  sendEmailConfirmation(tracking);
  downloadShippingReceipt();
  showToast(`${getTranslation("payment_success")} | ${tracking}`);
  cart = [];
  updateCart();
  closePayment();
}

function confirmPayment() {
  validatePayment();
}

function sanitizeCardNumber(value) {
  return (value || "").replace(/\D/g, "");
}

function isValidCardNumber(number) {
  return /^\d{13,19}$/.test(number);
}

function isValidExpiryDate(value) {
  const cleaned = (value || "").trim();
  const match = cleaned.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;

  const month = Number(match[1]);
  return month >= 1 && month <= 12;
}

function isValidCvv(value) {
  const cleaned = (value || "").replace(/\s+/g, "");
  return /^\d{3,4}$/.test(cleaned);
}

// ===================
// ===================
// NOTIFICACIONES
// ===================

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function setupPaymentContentInputs() {
  const contents = Array.from(document.querySelectorAll(".payment-content"));

  contents.forEach((content) => {
    const inputs = Array.from(content.querySelectorAll("input"));

    inputs.forEach((input, index) => {
      input.required = true;

      input.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();

        const nextInput = inputs[index + 1];
        if (nextInput) {
          nextInput.focus();
          return;
        }

        validatePayment();
      });
    });
  });
}

const timeWidgetState = {
  latitude: null,
  longitude: null,
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
  intervalId: null
};

function inferRegionFromTimeZone(timeZone) {
  const normalized = (timeZone || "").toLowerCase();

  if (normalized.startsWith("america/")) return "America";
  if (normalized.startsWith("europe/")) return currentLanguage === "en" ? "Europe" : "Europa";
  if (normalized.startsWith("asia/")) return "Asia";
  if (normalized.startsWith("africa/")) return "Africa";
  if (normalized.startsWith("pacific/")) return currentLanguage === "en" ? "Oceania" : "Oceanía";
  if (normalized.startsWith("australia/")) return currentLanguage === "en" ? "Oceania" : "Oceanía";

  return currentLanguage === "en" ? "Global region" : "Región global";
}

function inferHemisphereFromState() {
  if (typeof timeWidgetState.latitude === "number") {
    return timeWidgetState.latitude >= 0 ? "north" : "south";
  }

  if (timeWidgetState.timezone.toLowerCase().startsWith("america/")) {
    return "north";
  }

  return "north";
}

function getSeasonLabel(date, hemisphere) {
  const month = date.getMonth() + 1;
  const north = {
    invierno: month === 12 || month === 1 || month === 2,
    primavera: month >= 3 && month <= 5,
    verano: month >= 6 && month <= 8,
    otono: month >= 9 && month <= 11
  };

  const south = {
    invierno: month >= 6 && month <= 8,
    primavera: month >= 9 && month <= 11,
    verano: month === 12 || month === 1 || month === 2,
    otono: month >= 3 && month <= 5
  };

  const current = hemisphere === "south" ? south : north;
  if (currentLanguage === "en") {
    if (current.primavera) return "Spring";
    if (current.verano) return "Summer";
    if (current.otono) return "Autumn";
    return "Winter";
  }

  if (current.primavera) return "Primavera";
  if (current.verano) return "Verano";
  if (current.otono) return "Otoño";
  return "Invierno";
}

function getGeoZoneLabel() {
  const region = inferRegionFromTimeZone(timeWidgetState.timezone);
  const zoneLabel = `${region} (${timeWidgetState.timezone})`;

  if (
    typeof timeWidgetState.latitude === "number" &&
    typeof timeWidgetState.longitude === "number"
  ) {
    const lat = timeWidgetState.latitude.toFixed(2);
    const lon = timeWidgetState.longitude.toFixed(2);
    return currentLanguage === "en"
      ? `${zoneLabel} | Lat ${lat}, Lon ${lon}`
      : `${zoneLabel} | Lat ${lat}, Lon ${lon}`;
  }

  return zoneLabel;
}

function updateTimeWidget() {
  const widget = document.getElementById("timeWidget");
  if (!widget) return;

  const horaEl = document.getElementById("widgetHora");
  const diaEl = document.getElementById("widgetDia");
  const epocaEl = document.getElementById("widgetEpoca");
  const zonaEl = document.getElementById("widgetZona");

  if (!horaEl || !diaEl || !epocaEl || !zonaEl) return;

  const now = new Date();
  const locale = currentLanguage === "en" ? "en-US" : "es-MX";
  const timeFormatter = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  const dayFormatter = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  horaEl.textContent = timeFormatter.format(now);
  diaEl.textContent = dayFormatter.format(now);
  epocaEl.textContent = getSeasonLabel(now, inferHemisphereFromState());
  zonaEl.textContent = getGeoZoneLabel();
}

function requestGeoForTimeWidget() {
  if (!("geolocation" in navigator)) return;

  navigator.geolocation.getCurrentPosition(
    (position) => {
      timeWidgetState.latitude = position.coords.latitude;
      timeWidgetState.longitude = position.coords.longitude;
      updateTimeWidget();
    },
    () => {
      updateTimeWidget();
    },
    {
      enableHighAccuracy: false,
      timeout: 5000,
      maximumAge: 600000
    }
  );
}

function initTimeWidget() {
  const widget = document.getElementById("timeWidget");
  if (!widget) return;

  updateTimeWidget();
  requestGeoForTimeWidget();

  if (timeWidgetState.intervalId) {
    clearInterval(timeWidgetState.intervalId);
  }

  timeWidgetState.intervalId = setInterval(updateTimeWidget, 1000);
}

window.confirmPayment = confirmPayment;

document.addEventListener("DOMContentLoaded", () => {
  updateTotal();
  setupPaymentContentInputs();
  setupSearchNavigation();
  setupLanguageSwitcher();
  updateCarousel();
  initTimeWidget();
});

window.addEventListener("resize", updateCarousel);


