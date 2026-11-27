(() => {
  'use strict';

  const PRODUCTS = [
    { id: 'notebook', name: 'Notebook', price: 250 },
    { id: 'penset', name: 'Pen Set', price: 120 },
  ];
  const MAX_QTY = 99;

  const cart = new Map();      // productId -> quantity
  let orderPlaced = false;     // guards against duplicate orders

  const $ = (sel) => document.querySelector(sel);
  const money = (n) => '₹' + n;
  const byId = (id) => PRODUCTS.find((p) => p.id === id);

  const els = {
    products: $('#products'),
    cartLines: $('#cart-lines'),
    cartEmpty: $('#cart-empty'),
    total: $('#order-total'),
    form: $('#checkout-form'),
    name: $('#customer-name'),
    nameError: $('#name-error'),
    cartError: $('#cart-error'),
    placeOrder: $('#place-order'),
    fieldset: $('#order-fieldset'),
    confirmation: $('#confirmation'),
  };

  // ---- Product list ----
  PRODUCTS.forEach((p) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="name">${p.name} — ${money(p.price)}</span>`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Add to cart';
    btn.dataset.testid = `add-${p.id}`;
    btn.setAttribute('data-testid', `add-${p.id}`);
    btn.addEventListener('click', () => setQty(p.id, (cart.get(p.id) || 0) + 1));
    li.appendChild(btn);
    els.products.appendChild(li);
  });

  // ---- Cart ----
  function setQty(id, qty) {
    qty = Math.min(MAX_QTY, qty);
    if (qty < 1) { cart.delete(id); } else { cart.set(id, qty); }
    clearErrors('cart');
    renderCart();
  }

  function renderCart() {
    // Rebuild rows only when items are added/removed (keeps input focus while typing).
    const existing = new Set([...els.cartLines.children].map((li) => li.dataset.id));
    for (const li of [...els.cartLines.children]) {
      if (!cart.has(li.dataset.id)) li.remove();
    }
    for (const id of cart.keys()) {
      if (!existing.has(id)) els.cartLines.appendChild(buildRow(byId(id)));
    }
    updateNumbers();
  }

  function buildRow(p) {
    const li = document.createElement('li');
    li.dataset.id = p.id;
    li.setAttribute('data-testid', `cart-line-${p.id}`);
    li.innerHTML = `
      <span class="name">${p.name} (${money(p.price)} each)</span>
      <button type="button" aria-label="Decrease quantity of ${p.name}" data-testid="dec-${p.id}">−</button>
      <input type="number" min="1" max="${MAX_QTY}" step="1" aria-label="Quantity of ${p.name}" data-testid="qty-${p.id}">
      <button type="button" aria-label="Increase quantity of ${p.name}" data-testid="inc-${p.id}">+</button>
      <span>Line total: <strong data-testid="line-total-${p.id}"></strong></span>
      <button type="button" aria-label="Remove ${p.name}" data-testid="remove-${p.id}">Remove</button>`;
    const q = (t) => li.querySelector(`[data-testid="${t}-${p.id}"]`);
    const input = q('qty');
    input.addEventListener('input', () => {
      const v = Number(input.value);
      if (Number.isInteger(v) && v >= 1 && v <= MAX_QTY) { cart.set(p.id, v); updateNumbers(); }
    });
    input.addEventListener('change', () => {      // normalise invalid entries on blur
      const v = Number(input.value);
      cart.set(p.id, Number.isInteger(v) && v >= 1 ? Math.min(v, MAX_QTY) : 1);
      updateNumbers();
    });
    q('dec').addEventListener('click', () => setQty(p.id, cart.get(p.id) - 1));
    q('inc').addEventListener('click', () => setQty(p.id, cart.get(p.id) + 1));
    q('remove').addEventListener('click', () => setQty(p.id, 0));
    return li;
  }

  function updateNumbers() {
    let total = 0;
    for (const li of els.cartLines.children) {
      const id = li.dataset.id;
      const qty = cart.get(id);
      const line = byId(id).price * qty;
      total += line;
      const input = li.querySelector(`[data-testid="qty-${id}"]`);
      if (document.activeElement !== input) input.value = qty;   // don't fight the user while typing
      li.querySelector(`[data-testid="line-total-${id}"]`).textContent = money(line);
    }
    els.total.textContent = money(total);
    els.cartEmpty.hidden = cart.size > 0;
  }

  // ---- Validation ----
  function clearErrors(which) {
    if (!which || which === 'name') { els.nameError.textContent = ''; els.name.removeAttribute('aria-invalid'); }
    if (!which || which === 'cart') { els.cartError.textContent = ''; }
  }
  els.name.addEventListener('input', () => clearErrors('name'));

  els.form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (orderPlaced) return;               // duplicate-submit guard
    clearErrors();

    let firstInvalid = null;
    if (cart.size === 0) {
      els.cartError.textContent = 'Your cart is empty. Add at least one item before placing an order.';
    }
    const name = els.name.value.trim();
    if (!name) {
      els.nameError.textContent = 'Please enter your name.';
      els.name.setAttribute('aria-invalid', 'true');
      firstInvalid = els.name;
    }
    if (cart.size === 0 || !name) {
      if (firstInvalid) firstInvalid.focus();
      return;                              // nothing is cleared: cart and typed name stay as-is
    }
    placeOrder(name);
  });

  // ---- Place order ----
  function placeOrder(name) {
    orderPlaced = true;
    els.placeOrder.disabled = true;
    els.fieldset.disabled = true;          // locks cart, products, name, and button

    const total = els.total.textContent;
    const ref = 'ORD-' + String(10000 + Math.floor(Math.random() * 90000));
    $('[data-testid="confirmation-message"]').textContent = `Thank you, ${name}. Your order has been placed.`;
    $('[data-testid="order-reference"]').textContent = ref;
    $('[data-testid="confirmation-total"]').textContent = total;
    els.confirmation.hidden = false;
  }

  $('#new-order').addEventListener('click', () => {
    cart.clear();
    orderPlaced = false;
    els.cartLines.replaceChildren();
    els.name.value = '';
    clearErrors();
    els.confirmation.hidden = true;
    els.fieldset.disabled = false;
    els.placeOrder.disabled = false;
    updateNumbers();
  });

  updateNumbers();
})();
