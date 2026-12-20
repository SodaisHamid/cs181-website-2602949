// ===== Site settings (edit these details) =====
// whatsapp: digits only with country code, no + or spaces
// Leave a value as "" to hide it on the website.
const SITE = {
  whatsapp: "923469613954",
  phone: "0346 9613954",
  email: "",
  address: ""
};

// ===== Shared code (runs on every page) =====

// Footer year (uses the current date)
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

// Mobile menu: show or hide the navigation
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

menuBtn.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

// Dark mode: switch the .dark class and remember it with localStorage
const darkBtn = document.getElementById("darkBtn");

const updateDarkButton = () => {
  const isDark = document.body.classList.contains("dark");
  darkBtn.textContent = isDark ? "Light mode" : "Dark mode";
};

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
updateDarkButton();

darkBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateDarkButton();
});

// Back to top button (BOM: window.scrollY and window.scrollTo)
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 300);
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== WhatsApp helpers =====
const makeWhatsAppLink = (text) => {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
};

// Every link with class "whatsapp-link" opens WhatsApp when a number is set
document.querySelectorAll(".whatsapp-link").forEach((link) => {
  if (SITE.whatsapp !== "") {
    link.href = makeWhatsAppLink("Hello, I would like to order from Al Sodais Himalayan Shilajit.");
    link.target = "_blank";
    link.rel = "noopener";
  }
});

// ===== Product helpers (home page and products page) =====
const formatPrice = (price) => {
  return typeof price === "number" ? `Rs. ${price.toLocaleString()}` : "On request";
};

const formatSize = (size) => {
  return size !== "" ? size : "On request";
};

// Order Now goes to WhatsApp, or to the contact form if no number is set yet
const makeOrderLink = (product) => {
  if (SITE.whatsapp !== "") {
    return makeWhatsAppLink(`Hello, I would like to order: ${product.name}.`);
  }
  return `contact.html?product=${encodeURIComponent(product.category)}`;
};

const makeOrderButton = (product) => {
  const link = document.createElement("a");
  link.className = "btn";
  link.href = makeOrderLink(product);
  link.textContent = "Order Now";
  if (SITE.whatsapp !== "") {
    link.target = "_blank";
    link.rel = "noopener";
  }
  return link;
};

const createInfoList = (product) => {
  const list = document.createElement("ul");
  list.className = "card-info";

  const sizeItem = document.createElement("li");
  sizeItem.textContent = `Pack size: ${formatSize(product.size)}`;

  const priceItem = document.createElement("li");
  priceItem.textContent = `Price: ${formatPrice(product.price)}`;

  list.append(sizeItem, priceItem);
  return list;
};

const detailsDialog = document.getElementById("detailsDialog");

// Open the details window for one product
const showDetails = (product) => {
  const body = document.getElementById("detailBody");
  body.textContent = "";

  const mainImg = document.createElement("img");
  mainImg.src = product.image;
  mainImg.alt = `${product.name} by Al Sodais`;

  // Small pictures under the big one: click to change the big picture
  const thumbs = document.createElement("div");
  thumbs.className = "thumbs";
  [product.image, ...(product.gallery || [])].forEach((src, index) => {
    const thumb = document.createElement("img");
    thumb.src = src;
    thumb.alt = `${product.name} picture ${index + 1}`;
    thumb.className = index === 0 ? "selected" : "";
    thumb.addEventListener("click", () => {
      mainImg.src = src;
      thumbs.querySelectorAll("img").forEach((t) => t.classList.remove("selected"));
      thumb.classList.add("selected");
    });
    thumbs.append(thumb);
  });

  const title = document.createElement("h2");
  title.textContent = product.name;

  const description = document.createElement("p");
  description.textContent = product.description;

  const list = createInfoList(product);
  const brandItem = document.createElement("li");
  brandItem.textContent = `Category: ${product.category}`;
  const brand = document.createElement("li");
  brand.textContent = "Brand: Al Sodais Himalayan Shilajit";
  const orderInfo = document.createElement("li");
  orderInfo.textContent = "How to order: tap Order Now to message us on WhatsApp";
  list.prepend(brandItem, brand);
  list.append(orderInfo);

  body.append(mainImg, thumbs, title, description, list, makeOrderButton(product));
  detailsDialog.showModal();
};

if (detailsDialog) {
  document.getElementById("closeDialog").addEventListener("click", () => {
    detailsDialog.close();
  });

  // Clicking the dark area outside the window also closes it
  detailsDialog.addEventListener("click", (event) => {
    if (event.target === detailsDialog) {
      detailsDialog.close();
    }
  });
}

// Build one product card from one product object
const createCard = (product) => {
  const card = document.createElement("article");
  card.className = "card";

  const img = document.createElement("img");
  img.className = "card-img";
  img.src = product.image;
  img.alt = `${product.name} by Al Sodais`;

  const category = document.createElement("p");
  category.className = "badge";
  category.textContent = product.category;

  const title = document.createElement("h3");
  title.textContent = product.name;

  const description = document.createElement("p");
  description.className = "card-desc";
  description.textContent = product.description;

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const detailsBtn = document.createElement("button");
  detailsBtn.type = "button";
  detailsBtn.className = "btn-outline";
  detailsBtn.textContent = "View Details";
  detailsBtn.addEventListener("click", () => {
    showDetails(product);
  });

  actions.append(detailsBtn, makeOrderButton(product));

  card.append(img, category, title, description, createInfoList(product), actions);
  return card;
};

// Backup copy of the products, used only if data/items.json cannot be loaded
// (for example when the page is opened by double-clicking the file).
// Keep it the same as data/items.json.
const backupProducts = [
  { id: 1, name: "Shilajit Resin", category: "Resin", price: null, size: "", image: "images/resin.webp", description: "Al Sodais Himalayan Shilajit in resin form. Message us on WhatsApp for current pack sizes and prices.", gallery: ["images/resin.webp"] },
  { id: 2, name: "Shilajit Powder", category: "Powder", price: null, size: "", image: "images/powder.webp", description: "Al Sodais Himalayan Shilajit in powder form. Message us on WhatsApp for current pack sizes and prices.", gallery: ["images/powder.webp"] },
  { id: 3, name: "Shilajit Capsules", category: "Capsules", price: null, size: "", image: "images/capsules.webp", description: "Al Sodais Himalayan Shilajit in capsule form. Message us on WhatsApp for current pack sizes and prices.", gallery: ["images/capsules.webp"] }
];

// Load products from data/items.json
const loadProducts = async () => {
  try {
    const response = await fetch("data/items.json");
    if (!response.ok) {
      throw new Error("Could not load products");
    }
    return await response.json();
  } catch (error) {
    return backupProducts;
  }
};

// ===== Home page: show all products as featured cards =====
const featuredList = document.getElementById("featuredList");

if (featuredList) {
  const showFeatured = async () => {
    try {
      const products = await loadProducts();
      featuredList.append(...products.map(createCard));
    } catch (error) {
      featuredList.textContent = "Products could not be loaded. Please refresh the page.";
    }
  };
  showFeatured();
}

// ===== Products page: search and category filter =====
const productList = document.getElementById("productList");

if (productList) {
  const searchBox = document.getElementById("searchBox");
  const filterButtons = document.querySelectorAll(".filter-btn");
  let allProducts = [];
  let currentCategory = "All";

  // Filter by category and search text, then show the cards
  const showProducts = () => {
    const searchText = searchBox.value.trim().toLowerCase();

    const filtered = allProducts.filter((product) => {
      const categoryMatch = currentCategory === "All" || product.category === currentCategory;
      const textMatch = `${product.name} ${product.category}`.toLowerCase().includes(searchText);
      return categoryMatch && textMatch;
    });

    productList.textContent = "";

    if (filtered.length === 0) {
      const message = document.createElement("p");
      message.textContent = "No products match your search. Try another word or choose All.";
      productList.append(message);
      return;
    }

    productList.append(...filtered.map(createCard));
  };

  const startProducts = async () => {
    try {
      allProducts = await loadProducts();
      showProducts();
    } catch (error) {
      productList.textContent = "Products could not be loaded. Please refresh the page.";
    }
  };

  searchBox.addEventListener("input", showProducts);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentCategory = button.dataset.category;
      filterButtons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      showProducts();
    });
  });

  startProducts();
}

// ===== Contact page: details, form validation and WhatsApp order =====
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  // Show contact details that are filled in SITE
  const contactInfo = document.getElementById("contactInfo");
  const contactList = document.getElementById("contactList");
  const details = [
    ["Phone", SITE.phone, `tel:${SITE.phone.replace(/\s/g, "")}`],
    ["Email", SITE.email, `mailto:${SITE.email}`],
    ["Address", SITE.address, ""]
  ].filter((row) => row[1] !== "");

  details.forEach(([label, value, href]) => {
    const item = document.createElement("li");
    item.append(`${label}: `);
    if (href !== "") {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = value;
      item.append(link);
    } else {
      item.append(value);
    }
    contactList.append(item);
  });

  if (details.length > 0) {
    contactInfo.hidden = false;
  }

  // Pre-select the product when coming from an Order Now button
  const productSelect = document.getElementById("product");
  const wantedProduct = new URLSearchParams(window.location.search).get("product");
  if (wantedProduct !== null) {
    productSelect.value = wantedProduct;
  }

  const formMessage = document.getElementById("formMessage");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\+?[0-9\s-]{7,}$/;

  contactForm.addEventListener("submit", (event) => {
    // Stop the page from reloading
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const product = productSelect.value;
    const message = document.getElementById("message").value.trim();

    let errorText = "";

    if (name === "") {
      errorText = "Please enter your name.";
    } else if (!phonePattern.test(phone)) {
      errorText = "Please enter a valid phone number.";
    } else if (!emailPattern.test(email)) {
      errorText = "Please enter a valid email, like name@example.com.";
    } else if (product === "") {
      errorText = "Please choose a product.";
    } else if (message === "") {
      errorText = "Please write a message.";
    } else if (SITE.whatsapp === "") {
      errorText = "Ordering is not available right now. Please try again later.";
    }

    if (errorText !== "") {
      formMessage.className = "error";
      formMessage.textContent = errorText;
      return;
    }

    const text = `Hello, my name is ${name}.\nProduct: ${product}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message}`;
    window.open(makeWhatsAppLink(text), "_blank");

    formMessage.className = "success";
    formMessage.textContent = `Thank you, ${name}. WhatsApp is opening with your message. Please press send.`;
    contactForm.reset();
  });
}
