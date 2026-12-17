// Named 20-Robot Fleet
const robotNames = [
  "Arjun", "Meera", "Vayu", "Tara", "Kiran", "Nila",
  "Rohan", "Diya", "Aarav", "Sia", "Vikram", "Ananya", "Dev",
  "Kabir", "Maya", "Zara", "Ishaan", "Neha", "Vivaan", "Riya"
];

const robots = robotNames.map((name, idx) => ({
  id: `BOT-${String(idx + 1).padStart(2, "0")}`,
  name,
  section: idx < 6 ? "xerox" : idx < 13 ? "stationery" : "food",
  status: "idle"
}));

// Food Menu organized in 4 scrollable columns
const foodData = {
  breakfast: [
    { id: "b1", name: "Idli (2 pcs)", desc: "Soft idli + sambar & chutney", price: 35, icon: "⚪" },
    { id: "b2", name: "Masala Dosa", desc: "Crispy dosa with aloo palya", price: 50, icon: "🥞" },
    { id: "b3", name: "Plain Dosa", desc: "Golden roast with chutney", price: 40, icon: "🫓" },
    { id: "b4", name: "Puri Sagu", desc: "3 fluffy puris + veg sagu", price: 45, icon: "🍛" },
    { id: "b5", name: "Vada (2 pcs)", desc: "Crispy medu vada", price: 35, icon: "🍩" },
    { id: "b6", name: "Upma / Khara Bath", desc: "Hot rava upma", price: 30, icon: "🥣" }
  ],
  lunch: [
    { id: "l1", name: "Rice & Sambar", desc: "Budget student meal", price: 70, icon: "🍚" },
    { id: "l2", name: "Chapati Meal (3 pcs)", desc: "With veg curry & dal", price: 75, icon: "🫓" },
    { id: "l3", name: "Parotta Curry (2 pcs)", desc: "Kerala parotta + kurma", price: 85, icon: "🥘" },
    { id: "l4", name: "South Mini Meals", desc: "Rice, sambar, rasam, curd", price: 100, icon: "🍱" },
    { id: "l5", name: "Veg Fried Rice", desc: "Served with raitha", price: 80, icon: "🍛" }
  ],
  drinks: [
    { id: "d1", name: "Masala Tea", desc: "Hot elaichi chai", price: 15, icon: "🍵" },
    { id: "d2", name: "Filter Coffee", desc: "South Indian coffee", price: 20, icon: "☕" },
    { id: "d3", name: "Cold Coffee", desc: "Chilled 250ml cup", price: 40, icon: "🥤" },
    { id: "d4", name: "Mosambi Juice", desc: "Fresh sweet lime juice", price: 35, icon: "🍊" },
    { id: "d5", name: "Watermelon Juice", desc: "Chilled & refreshing", price: 30, icon: "🍉" }
  ],
  snacks: [
    { id: "s1", name: "Gobi Manchurian", desc: "Crispy cauliflower dry", price: 55, icon: "🥦", sauce: true },
    { id: "s2", name: "Veg Noodles", desc: "Street-style hakka noodles", price: 60, icon: "🍜", sauce: true },
    { id: "s3", name: "Samosa (2 pcs)", desc: "Hot potato samosa", price: 25, icon: "🥟", sauce: true },
    { id: "s4", name: "Veg Momos (6 pcs)", desc: "Steamed dumplings", price: 50, icon: "🥟", sauce: true },
    { id: "s5", name: "French Fries", desc: "Salted crispy fries", price: 45, icon: "🍟", sauce: true }
  ]
};

// Stationery Store
const stationeryItems = [
  { id: "st1", name: "A4 Notebook (100 pages)", desc: "Single line ruled", price: 45, icon: "📘" },
  { id: "st2", name: "A4 Notebook (200 pages)", desc: "Unruled / Ruled", price: 75, icon: "📒" },
  { id: "st3", name: "Short Book (50 pages)", desc: "Handy pocket size", price: 20, icon: "📓" },
  { id: "st4", name: "Long Size Notebook", desc: "172 pages standard", price: 60, icon: "📕" },
  { id: "st5", name: "Pencil (Black)", desc: "HB dark graphite", price: 10, icon: "✏️" },
  { id: "st6", name: "Pencil (Blue)", desc: "Checking / diagrams", price: 12, icon: "🔵" },
  { id: "st7", name: "Pencil (Red)", desc: "Highlighting / margins", price: 12, icon: "🔴" },
  { id: "st8", name: "Glass Sheets (5 pcs)", desc: "For project report covers", price: 30, icon: "🪟" },
  { id: "st9", name: "Buffer Sheets (10 pcs)", desc: "Thick report divider sheets", price: 25, icon: "📄" }
];

// Preset Xerox Items
const xeroxPresets = [
  { id: "x1", name: "Spiral Binding", desc: "Up to 100 pages + cover", price: 40, icon: "📚" },
  { id: "x2", name: "Lab Record Sheet Pack", desc: "20 ruled/unruled sheets", price: 30, icon: "📝" }
];

let cart = [];
let activeBot = null;
let deliveryTimers = [];

// DOM References
const studentName = document.getElementById("student-name");
const studentUsn = document.getElementById("student-usn");
const studentGender = document.getElementById("student-gender");
const studentDept = document.getElementById("student-dept");
const roomNumber = document.getElementById("room-number");
const timeSlot = document.getElementById("time-slot");
const accessWarning = document.getElementById("access-warning");
const activeSlotBadge = document.getElementById("active-slot-badge");

const previewAvatar = document.getElementById("preview-avatar");
const previewName = document.getElementById("preview-name");
const previewMeta = document.getElementById("preview-meta");

const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const subtotalEl = document.getElementById("subtotal");
const totalPriceEl = document.getElementById("total-price");
const ruleBanner = document.getElementById("rule-banner");
const checkoutBtn = document.getElementById("checkout-btn");
const cancelBtn = document.getElementById("cancel-btn");

const codInputGroup = document.getElementById("cod-input-group");
const cashGivenInput = document.getElementById("cash-given");
const changePreview = document.getElementById("change-preview");

const trackerBox = document.getElementById("tracker-box");
const assignedBotLabel = document.getElementById("assigned-bot-label");
const trackerStatus = document.getElementById("tracker-status");
const progressFill = document.getElementById("progress-fill");
const trackerMessage = document.getElementById("tracker-message");
const confirmArrivalBtn = document.getElementById("confirm-arrival-btn");
const liveLocationText = document.getElementById("live-location-text");
const animatedRobot = document.getElementById("animated-robot");

const fleetGrid = document.getElementById("fleet-grid");
const idleCountEl = document.getElementById("idle-count");
const activeCountEl = document.getElementById("active-count");

const paymentModal = document.getElementById("payment-modal");
const qrSection = document.getElementById("qr-section");
const qrTitle = document.getElementById("qr-title");
const codSection = document.getElementById("cod-section");
const modalAmount = document.getElementById("modal-amount");
const codBill = document.getElementById("cod-bill");
const codInserted = document.getElementById("cod-inserted");
const codChange = document.getElementById("cod-change");
const paymentSuccess = document.getElementById("payment-success");
const completePaymentBtn = document.getElementById("complete-payment-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const modalOrderInfo = document.getElementById("modal-order-info");

// Render Food Columns
function renderFoodColumns() {
  Object.keys(foodData).forEach((cat) => {
    const container = document.getElementById(`col-${cat}`);
    container.innerHTML = foodData[cat]
      .map(
        (item) => `
      <div class="mini-item">
        <div class="mini-top">
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="mini-icon">${item.icon}</span>
            <div class="mini-info">
              <strong>${item.name}</strong>
              <small>${item.desc}</small>
            </div>
          </div>
          <span class="price">₹${item.price}</span>
        </div>
        <div class="mini-bottom">
          ${
            item.sauce
              ? `<select class="sauce-select" id="sauce-${item.id}">
                  <option value="With Sauce">With Sauce</option>
                  <option value="Without Sauce">Without Sauce</option>
                </select>`
              : `<span></span>`
          }
          <button class="btn-add" onclick="addFood('${cat}','${item.id}')">+ Add</button>
        </div>
      </div>`
      )
      .join("");
  });
}

function renderStationeryAndXerox() {
  document.getElementById("stationery-grid").innerHTML = stationeryItems
    .map(
      (item) => `
    <div class="product-card">
      <div><div class="product-icon">${item.icon}</div><h3>${item.name}</h3><p>${item.desc}</p></div>
      <div class="product-footer"><span class="price">₹${item.price}</span><button class="btn-add" onclick="addDirect('${item.id}','${item.name}',${item.price},'stationery')">+ Add</button></div>
    </div>`
    )
    .join("");

  document.getElementById("xerox-grid").innerHTML = xeroxPresets
    .map(
      (item) => `
    <div class="product-card">
      <div><div class="product-icon">${item.icon}</div><h3>${item.name}</h3><p>${item.desc}</p></div>
      <div class="product-footer"><span class="price">₹${item.price}</span><button class="btn-add" onclick="addDirect('${item.id}','${item.name}',${item.price},'xerox')">+ Add</button></div>
    </div>`
    )
    .join("");
}

function renderFleet() {
  const idle = robots.filter((r) => r.status === "idle").length;
  idleCountEl.textContent = idle;
  activeCountEl.textContent = robots.length - idle;
  fleetGrid.innerHTML = robots
    .map(
      (b) => `
    <div class="bot-card ${b.status}">
      <span class="bot-id">🤖 ${b.name}</span>
      <span class="bot-sec">${b.id} • ${b.section.toUpperCase()}</span>
      <span class="bot-status">${b.status === "idle" ? "AVAILABLE" : "DELIVERING"}</span>
    </div>`
    )
    .join("");
}

// Add Items
window.addFood = function (cat, id) {
  const item = foodData[cat].find((i) => i.id === id);
  const sauceEl = document.getElementById(`sauce-${id}`);
  const finalName = sauceEl ? `${item.name} (${sauceEl.value})` : item.name;
  addDirect(sauceEl ? `${id}-${sauceEl.value}` : id, finalName, item.price, "food");
};

window.addDirect = function (id, name, price, category) {
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, name, price, category, qty: 1 });
  validateAndUpdateUI();
};

document.getElementById("add-xerox-btn").addEventListener("click", () => {
  const type = document.getElementById("xerox-type").value;
  const side = document.getElementById("xerox-side").value;
  const copies = parseInt(document.getElementById("xerox-copies").value, 10) || 1;
  const unitPrice = type === "bw" ? 2 : 10;
  const totalCost = unitPrice * copies * (side === "Front & Back" ? 2 : 1);
  const label = `${type === "bw" ? "B&W" : "Color"} Xerox (${side}, ${copies} copies)`;
  addDirect(`xr-${Date.now()}`, label, totalCost, "xerox");
});

window.changeQty = function (id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
  validateAndUpdateUI();
};

// Validation & UI Update
function validateAndUpdateUI() {
  const dept = studentDept.value;
  const room = parseInt(roomNumber.value, 10);
  const slot = timeSlot.value;

  previewAvatar.textContent = studentGender.value === "girl" ? "👧" : "👦";
  previewName.textContent = studentName.value.trim() || "Guest Student";
  previewMeta.textContent = `${dept} • Room ${isNaN(room) ? "--" : room} ${studentUsn.value ? "• " + studentUsn.value : ""}`;
  activeSlotBadge.textContent = `Slot: ${timeSlot.options[timeSlot.selectedIndex].text.split("(")[0].trim()}`;

  let blockedReason = "";
  if (dept === "MBA" || dept === "MCA") {
    blockedReason = `⛔ ${dept} students are NOT allowed to book CampusBot deliveries.`;
  } else if (dept === "LIBRARY") {
    blockedReason = "⚠️ Delivery inside the Library is NOT ALLOWED. Please collect outside at the corridor.";
  } else if (isNaN(room) || room < 100 || room > 450) {
    blockedReason = "⚠️ Room number must be between 100 and 450.";
  } else if (slot === "class") {
    blockedReason = "⛔ Ordering is blocked during class hours! Select Break, Lunch, Before Class, or After College.";
  }

  if (blockedReason) {
    accessWarning.textContent = blockedReason;
    accessWarning.classList.remove("hidden");
  } else {
    accessWarning.classList.add("hidden");
  }

  const hardBlocked =
    dept === "MBA" ||
    dept === "MCA" ||
    slot === "class" ||
    isNaN(room) ||
    room < 100 ||
    room > 450;

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalAmount = cart.reduce((s, i) => s + i.price * i.qty, 0);
  cartCountEl.textContent = totalItems;
  subtotalEl.textContent = `₹${totalAmount}`;
  totalPriceEl.textContent = `₹${totalAmount}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<li class="empty-cart">Your bag is empty.</li>`;
    ruleBanner.className = "rule-banner rule-neutral";
    ruleBanner.innerHTML = "Add at least <b>2 items</b> to dispatch a robot.";
  } else {
    cartItemsEl.innerHTML = cart
      .map(
        (i) => `
      <li class="cart-item">
        <div><strong>${i.name}</strong><br><small>₹${i.price} × ${i.qty} = ₹${i.price * i.qty}</small></div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty('${i.id}',-1)">−</button>
          <span>${i.qty}</span>
          <button class="qty-btn" onclick="changeQty('${i.id}',1)">+</button>
        </div>
      </li>`
      )
      .join("");

    if (totalItems === 1) {
      ruleBanner.className = "rule-banner rule-warn";
      ruleBanner.innerHTML = "<b>Single item not eligible.</b> Collect at corridor or add 1 more item.";
    } else {
      ruleBanner.className = "rule-banner rule-ok";
      ruleBanner.innerHTML = `✅ <b>${totalItems} items</b> ready for robot delivery.`;
    }
  }

  const payMethod = document.querySelector('input[name="payment"]:checked').value;
  codInputGroup.classList.toggle("hidden", payMethod !== "cod");
  const cashGiven = parseInt(cashGivenInput.value, 10) || totalAmount;
  const change = Math.max(0, cashGiven - totalAmount);
  changePreview.innerHTML = `Robot will return: <b>₹${change}</b>`;

  checkoutBtn.disabled = hardBlocked || totalItems < 2 || Boolean(activeBot);
}

function clearDeliveryTimers() {
  deliveryTimers.forEach((t) => clearTimeout(t));
  deliveryTimers = [];
}

// Dispatch Robot
checkoutBtn.addEventListener("click", () => {
  const room = roomNumber.value;
  const totalAmount = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const cashGiven =
    payment === "cod"
      ? Math.max(totalAmount, parseInt(cashGivenInput.value, 10) || totalAmount)
      : totalAmount;

  let bot =
    robots.find((r) => r.section === cart[0].category && r.status === "idle") ||
    robots.find((r) => r.status === "idle");

  if (!bot) {
    alert("All 20 robots are currently busy!");
    return;
  }

  bot.status = "busy";
  activeBot = { bot, room, totalAmount, payment, cashGiven, change: cashGiven - totalAmount };
  renderFleet();
  cancelBtn.classList.remove("hidden");
  trackerBox.classList.remove("hidden");
  confirmArrivalBtn.classList.add("hidden");
  assignedBotLabel.textContent = `🤖 ${bot.name} (${bot.id})`;

  const stages = [
    { pos: "2%", pct: "15%", status: "Gate", msg: `${bot.name} is near the Campus Gate.` },
    { pos: "34%", pct: "45%", status: "Entering", msg: `${bot.name} is entering the college building.` },
    { pos: "66%", pct: "75%", status: "Corridor", msg: `${bot.name} is moving in the corridor near Room ${room}.` },
    { pos: "96%", pct: "100%", status: "Arrived", msg: `${bot.name} has reached Room ${room}! Ready to collect delivery.` }
  ];

  stages.forEach((st, idx) => {
    const t = setTimeout(() => {
      animatedRobot.style.left = st.pos;
      progressFill.style.width = st.pct;
      trackerStatus.textContent = st.status;
      trackerMessage.textContent = st.msg;
      liveLocationText.textContent = st.msg;
      if (idx === stages.length - 1) confirmArrivalBtn.classList.remove("hidden");
    }, idx * 2000);
    deliveryTimers.push(t);
  });

  validateAndUpdateUI();
});

// Cancel Active Order
cancelBtn.addEventListener("click", () => {
  clearDeliveryTimers();
  if (activeBot) {
    activeBot.bot.status = "idle";
    activeBot = null;
  }
  animatedRobot.style.left = "2%";
  liveLocationText.textContent = "Order cancelled — robot returned to base.";
  trackerBox.classList.add("hidden");
  cancelBtn.classList.add("hidden");
  renderFleet();
  validateAndUpdateUI();
});

// Payment Modal
confirmArrivalBtn.addEventListener("click", () => {
  if (!activeBot) return;
  modalOrderInfo.textContent = `${activeBot.bot.name} is waiting outside Room ${activeBot.room}.`;
  if (activeBot.payment === "cod") {
    qrSection.classList.add("hidden");
    codSection.classList.remove("hidden");
    codBill.textContent = `₹${activeBot.totalAmount}`;
    codInserted.textContent = `₹${activeBot.cashGiven}`;
    codChange.textContent = `₹${activeBot.change}`;
  } else {
    qrSection.classList.remove("hidden");
    codSection.classList.add("hidden");
    qrTitle.textContent =
      activeBot.payment === "phonepe"
        ? "Scan PhonePe QR on Robot Screen:"
        : "Scan UPI QR on Robot Screen:";
    modalAmount.textContent = `₹${activeBot.totalAmount}`;
  }
  paymentSuccess.classList.add("hidden");
  completePaymentBtn.classList.remove("hidden");
  closeModalBtn.classList.add("hidden");
  paymentModal.classList.remove("hidden");
});

completePaymentBtn.addEventListener("click", () => {
  paymentSuccess.classList.remove("hidden");
  completePaymentBtn.classList.add("hidden");
  closeModalBtn.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
  paymentModal.classList.add("hidden");
  clearDeliveryTimers();
  if (activeBot) {
    activeBot.bot.status = "idle";
    activeBot = null;
  }
  cart = [];
  animatedRobot.style.left = "2%";
  liveLocationText.textContent = "Delivery completed!";
  trackerBox.classList.add("hidden");
  cancelBtn.classList.add("hidden");
  renderFleet();
  validateAndUpdateUI();
});

// Tab Switching
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".store-panel").forEach((p) => p.classList.add("hidden"));
    document.getElementById(`store-${btn.dataset.store}`).classList.remove("hidden");
  });
});

// Event Listeners
[studentName, studentUsn, studentGender, studentDept, roomNumber, timeSlot, cashGivenInput].forEach((el) =>
  el.addEventListener("input", validateAndUpdateUI)
);
document
  .querySelectorAll('input[name="payment"]')
  .forEach((r) => r.addEventListener("change", validateAndUpdateUI));

// Init
renderFoodColumns();
renderStationeryAndXerox();
renderFleet();
validateAndUpdateUI();