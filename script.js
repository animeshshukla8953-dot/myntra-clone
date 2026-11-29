// ===== PHOTO HELPER =====
// All product pictures come from Unsplash. photo("ID") builds the full image URL.
// To use a different picture, copy the ID from any Unsplash photo link.
function photo(id) {
  return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=600&q=80";
}

// If a photo fails to load, hide the broken-image icon (the grey box stays tidy)
function failedImg(img) {
  img.onerror = null;
  img.style.visibility = "hidden";
}

// ===== PRODUCT DATA =====
// Each product is an object. Change images/prices here to customise the site.
var products = [
  { id: 1,  name: "Solid Round Neck T-shirt",   brand: "Roadster",    category: "Men",    price: 399,  mrp: 999,  image: photo("1521572163474-6864f9cf17ab"),  desc: "Soft cotton t-shirt with a regular fit. Perfect for daily wear." },
  { id: 2,  name: "Slim Fit Stretch Jeans",     brand: "Levis",       category: "Men",    price: 1499, mrp: 2999, image: photo("1542272604-787c3835535d"),   desc: "Dark blue slim fit jeans with a little stretch for comfort." },
  { id: 3,  name: "Running Sports Shoes",       brand: "HRX",         category: "Men",    price: 1799, mrp: 3599, image: photo("1542291026-7eec264c27ff"),   desc: "Lightweight running shoes with a cushioned sole." },
  { id: 4,  name: "Analogue Wrist Watch",       brand: "Fossil",      category: "Men",    price: 3999, mrp: 7995, image: photo("1523275335684-37898b6baf30"),   desc: "Classic round dial watch with a leather-look strap." },
  { id: 5,  name: "Relaxed Fit Casual Top",   brand: "Libas",       category: "Women",  price: 699,  mrp: 1799, image: photo("1515886657613-9f3515b0c78f"), desc: "Easy casual top with a relaxed fit. Goes well with jeans or skirts." },
  { id: 6,  name: "Fit and Flare Party Dress",  brand: "H&M",         category: "Women",  price: 1299, mrp: 2599, image: photo("1496747611176-843222e1e57c"), desc: "Knee length dress with a flared bottom. Great for parties." },
  { id: 7,  name: "Structured Hand Bag",        brand: "Baggit",      category: "Women",  price: 999,  mrp: 2499, image: photo("1584917865442-de89df76afd3"),   desc: "Spacious handbag with two handles and an inner zip pocket." },
  { id: 8,  name: "Elegant Evening Dress",      brand: "Biba",        category: "Women",  price: 1599, mrp: 3199, image: photo("1539109136881-3be0616acf4b"), desc: "Graceful dress for parties and weddings with a flattering fit." },
  { id: 9,  name: "Kids Casual T-shirt",       brand: "Kook N Keech", category: "Kids",  price: 349,  mrp: 699,  image: photo("1503944583220-79d8926ad5e2"), desc: "Bright cotton t-shirt for boys. Comfortable and easy to wash." },
  { id: 10, name: "Girls Party Frock",          brand: "Hopscotch",   category: "Kids",   price: 799,  mrp: 1599, image: photo("1518831959646-742c3a14ebf7"),  desc: "Pretty frock for girls with a soft inner lining." },
  { id: 11, name: "Kids Casual Sneakers",          brand: "Puma",        category: "Kids",   price: 1199, mrp: 2399, image: photo("1560769629-975ec94e6a86"),  desc: "Easy to wear velcro shoes for kids." },
  { id: 12, name: "Cotton Cushion Cover Set",   brand: "Home Centre", category: "Home",   price: 449,  mrp: 899,  image: photo("1584100936595-c0654b55a2e6"), desc: "Set of 2 cushion covers to give your sofa a fresh look." },
  { id: 13, name: "Double Bedsheet with Pillow Covers", brand: "Bombay Dyeing", category: "Home", price: 899, mrp: 1999, image: photo("1522771739844-6a9f6d5f14af"), desc: "100% cotton double bedsheet with 2 matching pillow covers." },
  { id: 14, name: "Ceramic Flower Vase",        brand: "Chumbak",     category: "Home",   price: 599,  mrp: 1199, image: photo("1578500494198-246f612d3b3d"),   desc: "Handmade style ceramic vase to decorate your table." },
  { id: 15, name: "Matte Liquid Lipstick",      brand: "Lakme",       category: "Beauty", price: 349,  mrp: 599,  image: photo("1586495777744-4413f21062fa"), desc: "Long lasting matte lipstick in a bold pink shade." },
  { id: 16, name: "Eau de Parfum 100ml",        brand: "Wild Stone",  category: "Beauty", price: 549,  mrp: 1099, image: photo("1541643600914-78b084683601"),  desc: "Fresh and woody fragrance that lasts all day." },
  { id: 17, name: "Polarised Aviator Sunglasses", brand: "Ray-Ban",   category: "Women",  price: 2499, mrp: 4999, image: photo("1572635196237-14b3f281503f"), desc: "Classic sunglasses with UV protection lenses." },
  { id: 18, name: "Laptop Backpack 30L",        brand: "Wildcraft",   category: "Men",    price: 1299, mrp: 2599, image: photo("1553062407-98eeb64c6a62"), desc: "Roomy backpack with a padded laptop sleeve and two side pockets." },
  { id: 19, name: "Slim Fit Casual Shirt",      brand: "Peter England", category: "Men",  price: 799,  mrp: 1999, image: photo("1596755094514-f87e34085b2c"), desc: "Cotton shirt for office and outings." },
  { id: 20, name: "Summer Casual Outfit",       brand: "Vero Moda",   category: "Women",  price: 1199, mrp: 2399, image: photo("1434389677669-e08b4cac3105"), desc: "Light and breezy outfit made for warm days." },
  { id: 21, name: "Classic White Sneakers",     brand: "Adidas",      category: "Men",    price: 2799, mrp: 5599, image: photo("1549298916-b41d501d3772"), desc: "Clean white sneakers that match almost any outfit." },
  { id: 22, name: "Blazer and Smart Fit Set",   brand: "Raymond",     category: "Men",    price: 3499, mrp: 6999, image: photo("1507679799987-c73779587ccf"), desc: "Smart blazer for interviews, weddings and parties." },
  { id: 23, name: "Decor Lamp and Accessories", brand: "Home Centre", category: "Home",   price: 1099, mrp: 2199, image: photo("1513519245088-0e12902e5a38"), desc: "Warm table lamp to brighten your room." },
  { id: 24, name: "Daily Skincare Combo",       brand: "Mamaearth",   category: "Beauty", price: 649,  mrp: 1299, image: photo("1556228720-195a672e8a03"), desc: "Face wash, serum and moisturiser for everyday care." }
];

// ===== VARIABLES =====
var currentCategory = "All";   // selected category
var searchText = "";           // text typed in search bar

// Load saved data from localStorage (or start with empty lists)
var bag = JSON.parse(localStorage.getItem("bag")) || [];            // [{id, qty}]
var wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];  // [id, id, ...]

// Get HTML elements that we use many times
var productGrid = document.getElementById("productGrid");
var noResults = document.getElementById("noResults");
var searchInput = document.getElementById("searchInput");

// ===== HELPER FUNCTIONS =====

// Save bag and wishlist in localStorage
function saveData() {
  localStorage.setItem("bag", JSON.stringify(bag));
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// Find a product using its id
function getProduct(id) {
  return products.find(function (p) { return p.id === id; });
}

// Calculate discount percentage
function getDiscount(p) {
  return Math.round(((p.mrp - p.price) / p.mrp) * 100);
}

// Format number as rupees, e.g. 1499 -> Rs. 1,499
function rupees(amount) {
  return "\u20B9" + amount.toLocaleString("en-IN");
}

// Show a small message at the bottom of the screen
var toastTimer;
function showToast(message) {
  var toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2000);
}

// ===== SHOWING PRODUCTS =====

// Create HTML for one product card
function createCard(p) {
  var liked = wishlist.includes(p.id) ? "active" : "";
  var heart = wishlist.includes(p.id) ? "&#9829;" : "&#9825;";

  return '' +
    '<div class="product-card" onclick="openDetails(' + p.id + ')">' +
      '<span class="discount-tag">' + getDiscount(p) + '% OFF</span>' +
      '<img src="' + p.image + '" alt="' + p.name + '" onerror="failedImg(this)">' +
      '<div class="card-info">' +
        '<div class="card-brand">' + p.brand + '</div>' +
        '<div class="card-name">' + p.name + '</div>' +
        '<div class="price-row">' +
          '<span class="price">' + rupees(p.price) + '</span>' +
          '<span class="mrp">' + rupees(p.mrp) + '</span>' +
          '<span class="off">(' + getDiscount(p) + '% OFF)</span>' +
        '</div>' +
        '<div class="card-buttons">' +
          '<button class="btn-bag" onclick="addToBag(event, ' + p.id + ')">Add to Bag</button>' +
          '<button class="btn-heart ' + liked + '" onclick="toggleWishlist(event, ' + p.id + ')" aria-label="Wishlist">' + heart + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
}

// Show products on the page after applying category and search filters
function showProducts() {
  var filtered = products.filter(function (p) {
    var categoryMatch = (currentCategory === "All") || (p.category === currentCategory);
    var text = searchText.toLowerCase();
    var searchMatch = p.name.toLowerCase().includes(text) || p.brand.toLowerCase().includes(text);
    return categoryMatch && searchMatch;
  });

  // Build all cards
  var html = "";
  filtered.forEach(function (p) { html += createCard(p); });
  productGrid.innerHTML = html;

  // Show message if nothing was found
  if (filtered.length === 0) {
    noResults.style.display = "block";
    noResults.textContent = 'No products found for "' + searchText + '". Try a different search.';
  } else {
    noResults.style.display = "none";
  }

  // Update the section title
  var title = document.getElementById("productsTitle");
  if (searchText !== "") {
    title.textContent = "Search results";
  } else if (currentCategory === "All") {
    title.textContent = "Trending Now";
  } else {
    title.textContent = currentCategory === "Home" ? "Home & Living" : currentCategory;
  }

  // Highlight the active link in the navbar
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.classList.toggle("active", link.dataset.category === currentCategory);
  });
}

// ===== CATEGORY NAVIGATION =====
function showCategory(category) {
  currentCategory = category;
  searchText = "";
  searchInput.value = "";
  showProducts();
}

// ===== SEARCH =====
function doSearch() {
  searchText = searchInput.value.trim();
  currentCategory = "All";   // search in all categories
  showProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("searchBtn").addEventListener("click", doSearch);
searchInput.addEventListener("keyup", function (event) {
  // Search while typing; Enter also scrolls to the results
  if (event.key === "Enter") {
    doSearch();
  } else {
    searchText = searchInput.value.trim();
    currentCategory = "All";
    showProducts();
  }
});

// ===== WISHLIST =====
function toggleWishlist(event, id) {
  if (event) event.stopPropagation();   // do not open the details popup

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(function (itemId) { return itemId !== id; });
    showToast("Removed from wishlist");
  } else {
    wishlist.push(id);
    showToast("Added to wishlist");
  }
  saveData();
  refreshAll();
}

// ===== BAG =====
function addToBag(event, id) {
  if (event) event.stopPropagation();

  var item = bag.find(function (b) { return b.id === id; });
  if (item) {
    item.qty = item.qty + 1;       // already in bag, so increase quantity
  } else {
    bag.push({ id: id, qty: 1 });
  }
  saveData();
  refreshAll();
  showToast("Added to bag");
}

// change = +1 or -1
function changeQty(id, change) {
  var item = bag.find(function (b) { return b.id === id; });
  if (!item) return;

  item.qty = item.qty + change;
  if (item.qty < 1) {
    item.qty = 1;     // minimum quantity is 1 (use Remove to delete)
  }
  saveData();
  refreshAll();
}

function removeFromBag(id) {
  bag = bag.filter(function (b) { return b.id !== id; });
  saveData();
  refreshAll();
  showToast("Item removed from bag");
}

// Move a wishlist item into the bag
function moveToBag(id) {
  addToBag(null, id);
  wishlist = wishlist.filter(function (itemId) { return itemId !== id; });
  saveData();
  refreshAll();
}

// ===== SIDE PANEL (BAG AND WISHLIST) =====
var openPanelType = "";   // "bag" or "wishlist"

function openPanel(type) {
  openPanelType = type;
  renderPanel();
  document.getElementById("sidePanel").classList.add("open");
  document.getElementById("overlay").classList.add("show");
}

function renderPanel() {
  if (openPanelType === "bag") {
    renderBag();
  } else if (openPanelType === "wishlist") {
    renderWishlist();
  }
}

function renderBag() {
  var body = document.getElementById("panelBody");
  var footer = document.getElementById("panelFooter");
  document.getElementById("panelTitle").textContent = "Shopping Bag (" + getBagCount() + ")";

  // Empty bag message
  if (bag.length === 0) {
    body.innerHTML = '<div class="empty-state">' +
      '<h4>Your bag is empty</h4>' +
      '<p>Looks like you have not added anything yet.</p>' +
      '<button class="btn-primary" onclick="closeAll(); showCategory(\'All\')">Continue Shopping</button>' +
      '</div>';
    footer.innerHTML = "";
    return;
  }

  var html = "";
  var total = 0;
  bag.forEach(function (item) {
    var p = getProduct(item.id);
    total = total + p.price * item.qty;
    html += '<div class="panel-item">' +
      '<img src="' + p.image + '" alt="' + p.name + '" onerror="failedImg(this)">' +
      '<div class="panel-item-info">' +
        '<div class="card-brand">' + p.brand + '</div>' +
        '<div class="card-name">' + p.name + '</div>' +
        '<div class="qty-box">' +
          '<button onclick="changeQty(' + p.id + ', -1)" aria-label="Decrease">-</button>' +
          '<span>' + item.qty + '</span>' +
          '<button onclick="changeQty(' + p.id + ', 1)" aria-label="Increase">+</button>' +
        '</div>' +
        '<span class="price">' + rupees(p.price * item.qty) + '</span>' +
        '<span class="mrp">' + rupees(p.mrp * item.qty) + '</span>' +
      '</div>' +
      '<button class="remove-btn" onclick="removeFromBag(' + p.id + ')">Remove</button>' +
    '</div>';
  });
  body.innerHTML = html;

  footer.innerHTML = '<div class="total-row"><span>Total Amount</span><span>' + rupees(total) + '</span></div>' +
    '<button class="btn-full" onclick="placeOrder()">Place Order</button>';
}

function renderWishlist() {
  var body = document.getElementById("panelBody");
  var footer = document.getElementById("panelFooter");
  document.getElementById("panelTitle").textContent = "My Wishlist (" + wishlist.length + ")";
  footer.innerHTML = "";

  if (wishlist.length === 0) {
    body.innerHTML = '<div class="empty-state">' +
      '<h4>Your wishlist is empty</h4>' +
      '<p>Tap the heart on any product to save it here.</p>' +
      '<button class="btn-primary" onclick="closeAll(); showCategory(\'All\')">Start Shopping</button>' +
      '</div>';
    return;
  }

  var html = "";
  wishlist.forEach(function (id) {
    var p = getProduct(id);
    html += '<div class="panel-item">' +
      '<img src="' + p.image + '" alt="' + p.name + '" onerror="failedImg(this)">' +
      '<div class="panel-item-info">' +
        '<div class="card-brand">' + p.brand + '</div>' +
        '<div class="card-name">' + p.name + '</div>' +
        '<span class="price">' + rupees(p.price) + '</span>' +
        '<div class="card-buttons"><button class="btn-bag" onclick="moveToBag(' + p.id + ')">Move to Bag</button></div>' +
      '</div>' +
      '<button class="remove-btn" onclick="toggleWishlist(null, ' + p.id + ')">Remove</button>' +
    '</div>';
  });
  body.innerHTML = html;
}

// Fake order (this project has no backend)
function placeOrder() {
  bag = [];
  saveData();
  refreshAll();
  closeAll();
  showToast("Order placed successfully!");
}

// ===== PRODUCT DETAILS POPUP =====
function openDetails(id) {
  var p = getProduct(id);
  var liked = wishlist.includes(id) ? "active" : "";

  document.getElementById("detailsContent").innerHTML =
    '<div class="details">' +
      '<img src="' + p.image + '" alt="' + p.name + '" onerror="failedImg(this)">' +
      '<div class="details-info">' +
        '<h2>' + p.brand + '</h2>' +
        '<p class="details-name">' + p.name + '</p>' +
        '<p class="details-price">' + rupees(p.price) +
          ' <span class="mrp">' + rupees(p.mrp) + '</span>' +
          '<span class="off">(' + getDiscount(p) + '% OFF)</span></p>' +
        '<p class="details-tax">Inclusive of all taxes</p>' +
        '<p class="details-desc">' + p.desc + '</p>' +
        '<div class="details-buttons">' +
          '<button class="btn-bag" onclick="addToBag(event, ' + p.id + ')">Add to Bag</button>' +
          '<button class="wish-btn ' + liked + '" onclick="toggleWishlist(event, ' + p.id + '); openDetails(' + p.id + ')">' +
            (liked ? "&#9829; Wishlisted" : "&#9825; Wishlist") + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  document.getElementById("detailsModal").classList.add("show");
}

// Close the popup, side panel and overlay
function closeAll() {
  document.getElementById("detailsModal").classList.remove("show");
  document.getElementById("sidePanel").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
  openPanelType = "";
}

// Close popup when clicking on the dark area or pressing Escape
document.getElementById("detailsModal").addEventListener("click", function (event) {
  if (event.target === this) closeAll();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeAll();
});

// ===== UPDATE COUNTS (the small numbers on icons) =====
function getBagCount() {
  var total = 0;
  bag.forEach(function (item) { total = total + item.qty; });
  return total;
}

function updateCounts() {
  var bagBadge = document.getElementById("bagCount");
  var wishBadge = document.getElementById("wishlistCount");

  bagBadge.textContent = getBagCount();
  wishBadge.textContent = wishlist.length;
  bagBadge.style.display = getBagCount() > 0 ? "flex" : "none";
  wishBadge.style.display = wishlist.length > 0 ? "flex" : "none";
}

// Refresh everything on the screen after any change
function refreshAll() {
  updateCounts();
  showProducts();
  renderPanel();
}

// ===== BRAND DEAL ROW AND CATEGORY TILES =====
// To use real photos: save them in the images folder and change the "image" names below.
var deals = [
  { image: photo("1542291026-7eec264c27ff"),    off: "MIN. 40% OFF", text: "Step in Style",      brands: ["HRX", "Puma"],          category: "Men" },
  { image: photo("1584917865442-de89df76afd3"),    off: "MIN. 40% OFF", text: "All-Occasion Bags",  brands: ["Baggit", "Lavie"],      category: "Women" },
  { image: photo("1523275335684-37898b6baf30"),    off: "UP TO 60% OFF", text: "Premium Watches",     brands: ["Fossil", "Titan"],      category: "Men" },
  { image: photo("1515886657613-9f3515b0c78f"),  off: "MIN. 50% OFF", text: "Everyday Styles",  brands: ["Libas", "Biba"],        category: "Women" },
  { image: photo("1518831959646-742c3a14ebf7"),   off: "MIN. 30% OFF", text: "Kids Party Wear",    brands: ["Hopscotch", "Puma"],    category: "Kids" },
  { image: photo("1586495777744-4413f21062fa"), off: "MIN. 65% OFF", text: "Makeup Must-haves", brands: ["Lakme", "Maybelline"], category: "Beauty" }
];

var tiles = [
  { label: "T-shirts",        off: "30-60% OFF",    image: photo("1521572163474-6864f9cf17ab"),    category: "Men" },
  { label: "Jeans",           off: "UP TO 70% OFF", image: photo("1542272604-787c3835535d"),     category: "Men" },
  { label: "Men's Footwear",  off: "50-70% OFF",    image: photo("1542291026-7eec264c27ff"),     category: "Men" },
  { label: "Watches",         off: "UP TO 80% OFF", image: photo("1523275335684-37898b6baf30"),     category: "Men" },
  { label: "Women's Tops",          off: "40-70% OFF",    image: photo("1515886657613-9f3515b0c78f"),   category: "Women" },
  { label: "Dresses",         off: "40-80% OFF",    image: photo("1496747611176-843222e1e57c"),   category: "Women" },
  { label: "Bags & Wallets",  off: "30-80% OFF",    image: photo("1584917865442-de89df76afd3"),     category: "Women" },
  { label: "Kids Wear",       off: "50-70% OFF",    image: photo("1518831959646-742c3a14ebf7"),    category: "Kids" },
  { label: "Cushions",        off: "30-70% OFF",    image: photo("1584100936595-c0654b55a2e6"),  category: "Home" },
  { label: "Bedding",         off: "40-70% OFF",    image: photo("1522771739844-6a9f6d5f14af"), category: "Home" },
  { label: "Beauty & Makeup", off: "UP TO 60% OFF", image: photo("1586495777744-4413f21062fa"), category: "Beauty" },
  { label: "Fragrances",      off: "UP TO 60% OFF", image: photo("1541643600914-78b084683601"),  category: "Beauty" }
];

function renderDeals() {
  var html = "";
  deals.forEach(function (d) {
    html += '<a href="#products" class="deal-card" onclick="showCategory(\'' + d.category + '\')">' +
      '<img src="' + d.image + '" alt="' + d.text + '" onerror="failedImg(this)">' +
      '<div class="deal-text"><b>' + d.off + '</b><span>' + d.text + '</span></div>' +
      '<div class="deal-brands"><span>' + d.brands[0] + '</span><span>' + d.brands[1] + '</span></div>' +
    '</a>';
  });
  document.getElementById("dealRow").innerHTML = html;
}

function renderTiles() {
  var html = "";
  tiles.forEach(function (t) {
    html += '<a href="#products" class="tile" onclick="showCategory(\'' + t.category + '\')">' +
      '<img src="' + t.image + '" alt="' + t.label + '" onerror="failedImg(this)">' +
      '<div class="tile-info"><span>' + t.label + '</span><b>' + t.off + '</b><span>Shop Now</span></div>' +
    '</a>';
  });
  document.getElementById("tileGrid").innerHTML = html;
}

// ===== START =====
renderDeals();
renderTiles();
refreshAll();
