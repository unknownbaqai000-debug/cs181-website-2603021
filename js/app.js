// DOM & BOM: Footer Year
const footerYear = document.getElementById("footer-year");
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

// Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Dark Mode with localStorage Persistence
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("apex-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  if (themeToggle) themeToggle.textContent = "☀️";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("apex-theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
  });
}

// Dynamic Catalog State
let allItems = [];
let activeCategory = "all";
let savedIds = JSON.parse(localStorage.getItem("apex-saved") || "[]");

const galleryGrid = document.getElementById("gallery-grid");
const statusMsg = document.getElementById("status-msg");
const savedCountEl = document.getElementById("saved-count");

const updateSavedCount = () => {
  if (savedCountEl) {
    savedCountEl.textContent = String(savedIds.length);
  }
};

const openModal = (item) => {
  const modal = document.getElementById("detail-modal");
  if (!modal) return;
  document.getElementById("modal-img").src = item.image;
  document.getElementById("modal-img").alt = item.name;
  document.getElementById("modal-title").textContent = item.name;
  document.getElementById("modal-meta").textContent = `${item.category.toUpperCase()} • ${item.switchType}`;
  document.getElementById("modal-desc").textContent = item.description;
  document.getElementById("modal-price").textContent = `Rs. ${item.price.toLocaleString()}`;
  modal.classList.remove("hidden");
};

const renderCards = (items) => {
  if (!galleryGrid) return;
  galleryGrid.textContent = "";

  if (items.length === 0) {
    if (statusMsg) statusMsg.textContent = "No matching items found.";
    return;
  }

  if (statusMsg) statusMsg.textContent = `Showing ${items.length} item(s).`;

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const meta = document.createElement("p");
    meta.className = "card-meta";
    meta.textContent = `${item.category} • ${item.switchType}`;

    const price = document.createElement("p");
    price.className = "card-price";
    price.textContent = `Rs. ${item.price.toLocaleString()}`;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.textContent = "Quick View";
    detailBtn.addEventListener("click", () => openModal(item));

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    const isSaved = savedIds.includes(item.id);
    saveBtn.textContent = isSaved ? "Saved" : "Save";
    if (isSaved) saveBtn.classList.add("is-saved");

    saveBtn.addEventListener("click", () => {
      if (savedIds.includes(item.id)) {
        savedIds = savedIds.filter((id) => id !== item.id);
      } else {
        savedIds.push(item.id);
      }
      localStorage.setItem("apex-saved", JSON.stringify(savedIds));
      updateSavedCount();
      applyFilters();
    });

    actions.append(detailBtn, saveBtn);
    body.append(title, meta, price, actions);
    card.append(img, body);
    galleryGrid.append(card);
  });
};

const loadCatalog = async () => {
  if (!galleryGrid) return;
  try {
    const response = await fetch("data/items.json");
    if (!response.ok) throw new Error("Could not load catalog");
    allItems = await response.json();
    updateSavedCount();
    renderCards(allItems);
  } catch (err) {
    if (statusMsg) statusMsg.textContent = "Failed to load catalog. Open with Live Server.";
  }
};

loadCatalog();