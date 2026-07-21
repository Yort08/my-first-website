/* ==========================================================================
   TAURUS BIKES ON SHOPEE PH - ACTIVE LOGIC
   Logic: Screen View Toggles, E-commerce Cart Operations, Search Filters, Checkouts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- 1. Theme Toggle System --- */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  const savedTheme = localStorage.getItem('taurus-theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('taurus-theme', newTheme);
    });
  }


  /* --- 2. Screen View Navigation System --- */
  const welcomeView = document.getElementById('welcome-view');
  const loginView = document.getElementById('login-view');
  const dashboardView = document.getElementById('dashboard-view');

  const welcomeProceedBtn = document.getElementById('welcome-proceed-btn');
  const loginForm = document.getElementById('admin-login-form');
  const logoutBtn = document.getElementById('logout-btn');
  
  const passwordInput = document.getElementById('login-password');
  const passwordToggleBtn = document.querySelector('.password-toggle-btn');

  // Splash -> Login
  if (welcomeProceedBtn) {
    welcomeProceedBtn.addEventListener('click', () => {
      welcomeView.classList.add('view-hidden');
      loginView.classList.remove('view-hidden');
    });
  }

  // Password Visibility Toggle
  if (passwordToggleBtn && passwordInput) {
    passwordToggleBtn.addEventListener('click', () => {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      passwordToggleBtn.style.opacity = type === 'text' ? '1' : '0.7';
    });
  }

  // Login -> Shopee Store
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      loginView.classList.add('view-hidden');
      dashboardView.classList.remove('view-hidden');
      window.scrollTo(0, 0);
    });
  }

  // Logout Admin
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      dashboardView.classList.add('view-hidden');
      loginView.classList.remove('view-hidden');
      if (loginForm) loginForm.reset();
    });
  }


  /* --- 3. E-commerce Shopping Cart Engine --- */
  let cart = [];

  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartTrigger = document.getElementById('cart-drawer-trigger');
  const cartClose = document.getElementById('cart-drawer-close');
  const cartItemsContainer = document.getElementById('cart-items-container');
  
  const headerCartCount = document.getElementById('header-cart-count');
  const cartSubtotalVal = document.getElementById('cart-subtotal-val');

  // Toggle Drawer Open
  if (cartTrigger) {
    cartTrigger.addEventListener('click', () => {
      cartDrawer.classList.add('active');
      cartBackdrop.classList.add('active');
    });
  }

  // Toggle Drawer Close
  function closeCartDrawer() {
    cartDrawer.classList.remove('active');
    cartBackdrop.classList.remove('active');
  }

  if (cartClose) cartClose.addEventListener('click', closeCartDrawer);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);

  // Add product to Cart Array
  const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
  addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-product-id');
      const name = btn.getAttribute('data-name');
      const price = parseInt(btn.getAttribute('data-price'));
      const img = btn.getAttribute('data-img');

      // Check if item exists already
      const existingItem = cart.find(item => item.id === id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ id, name, price, img, quantity: 1 });
      }

      // Visual micro-feedback animation on button click
      btn.textContent = "Added ✓";
      btn.style.backgroundColor = "#4caf50";
      setTimeout(() => {
        btn.textContent = "Add to Cart";
        btn.style.backgroundColor = "";
      }, 1000);

      updateCartUI();
    });
  });

  // Render & calculate cart items
  function updateCartUI() {
    // 1. Calculate totals
    let totalItems = 0;
    let subtotal = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<p class="empty-cart-message">Your shopping cart is empty.</p>`;
    } else {
      cartItemsContainer.innerHTML = '';
      cart.forEach(item => {
        totalItems += item.quantity;
        subtotal += item.price * item.quantity;

        // Render card row
        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `
          <img src="${item.img}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${item.name}</h4>
            <span class="cart-item-price">₱${(item.price * item.quantity).toLocaleString()}</span>
          </div>
          <div class="cart-item-controls">
            <button class="qty-btn dec-qty" data-id="${item.id}">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
          </div>
          <button class="remove-item-btn" data-id="${item.id}" title="Remove item">×</button>
        `;
        cartItemsContainer.appendChild(row);
      });

      // Bind quantity modifications
      bindCartControls();
    }

    // 2. Reflect on DOM badges
    headerCartCount.textContent = totalItems;
    cartSubtotalVal.textContent = `₱${subtotal.toLocaleString()}`;
  }

  function bindCartControls() {
    // Increment buttons
    const incBtns = document.querySelectorAll('.inc-qty');
    incBtns.forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const item = cart.find(i => i.id === id);
        if (item) {
          item.quantity += 1;
          updateCartUI();
        }
      };
    });

    // Decrement buttons
    const decBtns = document.querySelectorAll('.dec-qty');
    decBtns.forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const item = cart.find(i => i.id === id);
        if (item) {
          item.quantity -= 1;
          if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
          }
          updateCartUI();
        }
      };
    });

    // Remove buttons
    const removeBtns = document.querySelectorAll('.remove-item-btn');
    removeBtns.forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        cart = cart.filter(i => i.id !== id);
        updateCartUI();
      };
    });
  }


  /* --- 4. Order Checkout Flow Panel --- */
  const cartCheckoutBtn = document.getElementById('cart-checkout-btn');
  const checkoutBlock = document.getElementById('checkout-block');
  const orderForm = document.getElementById('order-submission-form');
  const receiptBlock = document.getElementById('receipt-block');
  const storeProductsList = document.getElementById('store-products-list');
  const discoverBanner = document.querySelector('.discover-banner');
  const resetBtn = document.getElementById('reset-builder-btn');

  // Proceeds to details
  if (cartCheckoutBtn) {
    cartCheckoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        alert("Please add items to your cart before proceeding.");
        return;
      }
      closeCartDrawer();
      checkoutBlock.style.display = 'block';
      checkoutBlock.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Submit Order Details Form
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Generate invoice code
      const randNum = Math.floor(100000 + Math.random() * 900000);
      const trackingCode = `SHP-PH-${randNum}`;

      const name = document.getElementById('order-name').value;
      const phone = document.getElementById('order-phone').value;
      const address = document.getElementById('order-address').value;
      const paymentMode = document.getElementById('order-payment').value;

      // Compile subtotal pricing calculations
      let subtotal = 0;
      let specsHTML = '';
      
      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        specsHTML += `<li><span>${item.name} (x${item.quantity})</span><span>₱${itemTotal.toLocaleString()}</span></li>`;
      });

      specsHTML += `
        <li class="receipt-divider"></li>
        <li><span>Buyer Name</span><span>${name}</span></li>
        <li><span>Contact Number</span><span>${phone}</span></li>
        <li><span>Payment Method</span><span>${paymentMode}</span></li>
        <li><span>Delivery Address</span><span style="font-size: 0.75rem; text-align: right; max-width: 300px; line-height: 1.4;">${address}</span></li>
      `;

      // Fill in invoice card elements
      document.getElementById('receipt-order-id').textContent = trackingCode;
      document.getElementById('receipt-specs-output').innerHTML = specsHTML;
      document.getElementById('receipt-subtotal-price').textContent = `₱${subtotal.toLocaleString()}`;
      document.getElementById('receipt-final-price').textContent = `₱${subtotal.toLocaleString()}`;

      // Reset cart array state
      cart = [];
      updateCartUI();

      // Hide Store listings & details, reveal confirmation ticket
      discoverBanner.style.display = 'none';
      storeProductsList.parentElement.parentElement.style.display = 'none'; // main store container
      checkoutBlock.style.display = 'none';
      
      receiptBlock.style.display = 'block';
      receiptBlock.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Shop More Bikes (Reset flow)
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      // Clear forms
      orderForm.reset();

      // Re-enable stores layouts
      discoverBanner.style.display = 'block';
      storeProductsList.parentElement.parentElement.style.display = 'block';
      
      // Hide receipts
      receiptBlock.style.display = 'none';
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* --- 5. Shopee Search Filter Engine --- */
  const searchInput = document.getElementById('shopee-search-bar');
  const searchActionBtn = document.getElementById('search-action-btn');
  const productCards = document.querySelectorAll('.product-card');

  function runProductSearch() {
    const query = searchInput.value.toLowerCase().trim();

    productCards.forEach(card => {
      const productName = card.querySelector('.product-name').textContent.toLowerCase();
      
      if (productName.includes(query)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', runProductSearch);
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') runProductSearch();
    });
  }

  if (searchActionBtn) {
    searchActionBtn.addEventListener('click', runProductSearch);
  }


  /* --- 6. Scroll Fade-in Observer --- */
  const scrollElements = document.querySelectorAll('.product-card');

  const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        elementObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: "0px 0px -20px 0px"
  });

  scrollElements.forEach(element => {
    element.classList.add('fade-in-section');
    elementObserver.observe(element);
  });

});