/* Landing page interactions (no backend). */

function $(sel, root = document) {
  return root.querySelector(sel);
}
function $all(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function formatUSD(n) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function setHeaderElevation() {
  const header = document.querySelector("[data-elevate]");
  if (!header) return;
  const elevated = window.scrollY > 6;
  header.dataset.elevated = elevated ? "true" : "false";
}

function showToast(message) {
  const el = document.querySelector("[data-toast]");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => {
    el.hidden = true;
  }, 3200);
}

function setupNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const links = document.querySelector("[data-nav-links]");
  if (!toggle || !links) return;

  function close() {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Close on any link click (mobile).
  links.addEventListener("click", (e) => {
    if (e.target instanceof HTMLElement && e.target.tagName === "A") close();
  });

  // Close on outside click (mobile).
  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Node)) return;
    if (links.contains(e.target) || toggle.contains(e.target)) return;
    close();
  });
}

function setupSmoothScrollButtons() {
  $all("[data-scroll-to]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-scroll-to");
      if (!target) return;
      const el = document.querySelector(target);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function setupWaitlist() {
  const form = document.querySelector("[data-waitlist]");
  if (!form) return;

  const emailInput = form.querySelector('input[name="email"]');
  if (emailInput && emailInput instanceof HTMLInputElement) {
    const saved = localStorage.getItem("bill_waitlist_email");
    if (saved) emailInput.value = saved;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const email = String(fd.get("email") || "").trim();
    if (email) localStorage.setItem("bill_waitlist_email", email);
    showToast("Thanks! You’re on the waitlist (saved locally for this demo).");
    form.reset();
    if (emailInput && emailInput instanceof HTMLInputElement) emailInput.value = email;
  });
}

const DEMO_DATASETS = [
  {
    balances: {
      statementBalance: 2184.33,
      minDue: 35.0,
      dueDate: "Feb 18",
      utilization: 0.31,
    },
    categories: [
      { name: "Dining", color: "#A78BFA", amount: 344.2 },
      { name: "Groceries", color: "#22C55E", amount: 228.74 },
      { name: "Subscriptions", color: "#60A5FA", amount: 96.97 },
      { name: "Transport", color: "#FBBF24", amount: 85.11 },
      { name: "Bills", color: "#FB7185", amount: 142.55 },
      { name: "Shopping", color: "#34D399", amount: 212.8 },
    ],
    tips: [
      "Cancel 2 duplicate subscriptions (save ~$24/mo).",
      "Dining is trending up — set a weekly cap of $70.",
      "Pay $120 extra to reduce interest next cycle.",
    ],
    transactions: [
      { date: "Jan 04", merchant: "UBER *TRIP", category: "Transport", amount: 14.86 },
      { date: "Jan 05", merchant: "WHOLE FOODS", category: "Groceries", amount: 62.19 },
      { date: "Jan 06", merchant: "NETFLIX.COM", category: "Subscriptions", amount: 15.49 },
      { date: "Jan 08", merchant: "CHIPOTLE", category: "Dining", amount: 18.32 },
      { date: "Jan 10", merchant: "AMZN Mktp", category: "Shopping", amount: 47.98 },
      { date: "Jan 12", merchant: "CITY UTILITIES", category: "Bills", amount: 72.55 },
      { date: "Jan 14", merchant: "LOCAL COFFEE", category: "Dining", amount: 6.45 },
      { date: "Jan 18", merchant: "SPOTIFY", category: "Subscriptions", amount: 11.99 },
      { date: "Jan 22", merchant: "TRADER JOE'S", category: "Groceries", amount: 48.70 },
      { date: "Jan 27", merchant: "AIRLINE TICKET", category: "Travel", amount: 219.00 },
    ],
  },
  {
    balances: {
      statementBalance: 987.12,
      minDue: 25.0,
      dueDate: "Mar 03",
      utilization: 0.18,
    },
    categories: [
      { name: "Groceries", color: "#22C55E", amount: 198.55 },
      { name: "Dining", color: "#A78BFA", amount: 142.78 },
      { name: "Subscriptions", color: "#60A5FA", amount: 74.96 },
      { name: "Gas", color: "#FBBF24", amount: 66.4 },
      { name: "Bills", color: "#FB7185", amount: 122.0 },
    ],
    tips: [
      "You have 1 subscription you haven’t used recently — consider pausing it.",
      "Groceries are steady — try meal-prep to reduce dining by ~15%.",
      "Enable autopay for minimum due to avoid late fees.",
    ],
    transactions: [
      { date: "Feb 02", merchant: "SAFEWAY", category: "Groceries", amount: 55.41 },
      { date: "Feb 04", merchant: "HULU", category: "Subscriptions", amount: 17.99 },
      { date: "Feb 06", merchant: "SHELL OIL", category: "Gas", amount: 42.70 },
      { date: "Feb 07", merchant: "RESTAURANT", category: "Dining", amount: 32.10 },
      { date: "Feb 11", merchant: "ELECTRIC CO", category: "Bills", amount: 68.00 },
      { date: "Feb 15", merchant: "APPLE.COM/BILL", category: "Subscriptions", amount: 9.99 },
      { date: "Feb 19", merchant: "COSTCO", category: "Groceries", amount: 88.74 },
      { date: "Feb 22", merchant: "COFFEE SHOP", category: "Dining", amount: 5.65 },
    ],
  },
];

function pickDataset() {
  const i = Math.floor(Math.random() * DEMO_DATASETS.length);
  return DEMO_DATASETS[i];
}

function renderDemo(dataset) {
  // Balances
  const b = dataset.balances;
  const statementEl = document.querySelector("[data-statement-balance]");
  const minEl = document.querySelector("[data-min-due]");
  const dueEl = document.querySelector("[data-due-date]");
  const utilEl = document.querySelector("[data-util]");

  if (statementEl) statementEl.textContent = formatUSD(b.statementBalance);
  if (minEl) minEl.textContent = formatUSD(b.minDue);
  if (dueEl) dueEl.textContent = b.dueDate;
  if (utilEl) utilEl.textContent = `${Math.round(b.utilization * 100)}%`;

  // Categories
  const catRoot = document.querySelector("[data-categories]");
  if (catRoot) {
    const total = dataset.categories.reduce((s, c) => s + c.amount, 0) || 1;
    catRoot.innerHTML = "";
    dataset.categories
      .slice()
      .sort((a, b2) => b2.amount - a.amount)
      .forEach((c) => {
        const pct = clamp((c.amount / total) * 100, 4, 100);
        const row = document.createElement("div");
        row.className = "cat";
        row.innerHTML = `
          <div class="cat-top">
            <div class="cat-name">
              <span class="dot" style="background:${c.color}"></span>
              <span>${c.name}</span>
            </div>
            <div class="cat-amt">${formatUSD(c.amount)}</div>
          </div>
          <div class="track" aria-hidden="true"><div class="fill" style="width:${pct}%"></div></div>
        `;
        catRoot.appendChild(row);
      });
  }

  // Tips
  const tipsRoot = document.querySelector("[data-tips]");
  if (tipsRoot) {
    tipsRoot.innerHTML = "";
    dataset.tips.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      tipsRoot.appendChild(li);
    });
  }

  // Transactions
  const txRoot = document.querySelector("[data-transactions]");
  if (txRoot) {
    txRoot.innerHTML = "";
    dataset.transactions.forEach((t) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${t.date}</td>
        <td>${t.merchant}</td>
        <td>${t.category}</td>
        <td class="num">${formatUSD(t.amount)}</td>
      `;
      txRoot.appendChild(tr);
    });
  }
}

function resetDemo() {
  const statementEl = document.querySelector("[data-statement-balance]");
  const minEl = document.querySelector("[data-min-due]");
  const dueEl = document.querySelector("[data-due-date]");
  const utilEl = document.querySelector("[data-util]");
  if (statementEl) statementEl.textContent = "—";
  if (minEl) minEl.textContent = "—";
  if (dueEl) dueEl.textContent = "—";
  if (utilEl) utilEl.textContent = "—";

  const catRoot = document.querySelector("[data-categories]");
  if (catRoot) catRoot.innerHTML = '<div class="placeholder">Run the demo to see categorized totals.</div>';

  const tipsRoot = document.querySelector("[data-tips]");
  if (tipsRoot) tipsRoot.innerHTML = '<li class="placeholder">Run the demo to see tips based on statement patterns.</li>';

  const txRoot = document.querySelector("[data-transactions]");
  if (txRoot)
    txRoot.innerHTML =
      '<tr><td colspan="4" class="placeholder">Run the demo to populate transactions.</td></tr>';
}

function setupDemo() {
  const dropzone = document.querySelector("[data-dropzone]");
  const fileInput = document.querySelector("[data-file-input]");
  const pickFile = document.querySelector("[data-pick-file]");
  const runBtn = document.querySelector("[data-run-demo]");
  const resetBtn = document.querySelector("[data-reset-demo]");
  const status = document.querySelector("[data-status]");

  if (!dropzone || !fileInput || !runBtn || !resetBtn || !status) return;

  let busy = false;

  function setStatus(text) {
    status.textContent = text;
  }

  async function run(source) {
    if (busy) return;
    busy = true;
    runBtn.disabled = true;
    resetBtn.disabled = true;

    const name = source?.name ? ` (${source.name})` : "";
    setStatus(`Preparing demo${name}…`);
    await sleep(420);
    setStatus("Extracting statement tables…");
    await sleep(520);
    setStatus("Normalizing merchants…");
    await sleep(440);
    setStatus("Categorizing transactions with AI…");
    await sleep(560);
    setStatus("Generating tips and balance insights…");
    await sleep(520);

    renderDemo(pickDataset());
    setStatus("Done. (Demo results shown.)");
    showToast("Demo complete — scroll to review categories, tips, and balances.");

    busy = false;
    runBtn.disabled = false;
    resetBtn.disabled = false;
  }

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    const dt = e.dataTransfer;
    const f = dt?.files?.[0];
    if (f && f.type === "application/pdf") {
      run(f);
    } else {
      showToast("Please drop a PDF file for the demo.");
    }
  });

  if (pickFile) {
    pickFile.addEventListener("click", (e) => {
      e.preventDefault();
      fileInput.click();
    });
  }

  fileInput.addEventListener("change", () => {
    const f = fileInput.files?.[0];
    if (f) run(f);
  });

  runBtn.addEventListener("click", () => run(null));
  resetBtn.addEventListener("click", () => {
    resetDemo();
    setStatus("Ready.");
    showToast("Demo reset.");
  });
}

function init() {
  setupNav();
  setupSmoothScrollButtons();
  setupWaitlist();
  setupDemo();
  resetDemo();
  setHeaderElevation();
  window.addEventListener("scroll", setHeaderElevation, { passive: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

