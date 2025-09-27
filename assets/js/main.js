(function() {
  'use strict';

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  // Year
  var yearEl = $('#year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  // Cart Count
  var CART_KEY = 'ft_cart_count';
  function getCartCount() {
    var count = parseInt(localStorage.getItem(CART_KEY) || '0', 10);
    return isNaN(count) ? 0 : count;
  }
  function setCartCount(n) {
    localStorage.setItem(CART_KEY, String(n));
    var cc = $('#cart-count');
    if (cc) { cc.textContent = String(n); }
  }
  setCartCount(getCartCount());

  function bindAddToCart(root) {
    $all('.add-to-cart', root).forEach(function(btn) {
      btn.addEventListener('click', function() {
        var count = getCartCount() + 1;
        setCartCount(count);
        btn.classList.add('added');
        setTimeout(function() { btn.classList.remove('added'); }, 600);
      });
    });
  }
  bindAddToCart(document);

  // Newsletter
  var form = $('#newsletter-form');
  if (form) {
    var result = $('#newsletter-result');
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = $('#email');
      if (!email) return;
      var value = String(email.value || '').trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (ok) {
        result.textContent = 'Thanks! You\'re subscribed.';
        result.style.color = '#0a7f33';
        email.value = '';
      } else {
        result.textContent = 'Please enter a valid email address.';
        result.style.color = '#c0392b';
      }
    });
  }

  // Carousel controls
  $all('.carousel-controls .prev, .carousel-controls .next').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var targetSel = btn.getAttribute('data-target');
      if (!targetSel) return;
      var container = document.querySelector(targetSel);
      if (!container) return;
      var amount = container.clientWidth * 0.9;
      var direction = btn.classList.contains('next') ? 1 : -1;
      container.scrollBy({ left: direction * amount, behavior: 'smooth' });
    });
  });

  // Product Page population (product.html)
  var productDetail = $('#product-detail');
  if (productDetail) {
    var params = new URLSearchParams(window.location.search);
    var sku = params.get('sku') || 'OZ500';

    var productData = {
      'OZ330': { name: 'Orange Zest 330ml', price: 1.09, desc: 'Bright citrus comfort in a handy 330ml size.', theme: 'oz' },
      'OZ500': { name: 'Orange Zest 500ml', price: 1.49, desc: 'Bright citrus with a silky finish. The everyday indulgence.', theme: 'oz' },
      'OZ1500': { name: 'Orange Zest 1.5L', price: 2.49, desc: 'Family-sized Orange Zest for every gathering.', theme: 'oz' },
      'MY500': { name: 'Mint Yalla 500ml', price: 1.49, desc: 'Crisp mint uplift with a gentle sweetness.', theme: 'mint' },
      'DL500': { name: 'Date Latte Fizz 500ml', price: 1.69, desc: 'Notes of date and latte with a playful sparkle.', theme: 'date' },
      'PL500': { name: 'Pomegranate Light 500ml', price: 1.59, desc: 'Light, tart, and refreshing pomegranate.', theme: 'pomegranate' },
      'CC330': { name: 'Classic Cola 330ml', price: 0.99, desc: 'Timeless cola profile with a clean finish.', theme: 'cola' },
      'LL500': { name: 'Lemon Lift 500ml', price: 1.39, desc: 'Zesty lemon designed to brighten your day.', theme: 'lemon' },
      'GZ500': { name: 'Ginger Zing 500ml', price: 1.69, desc: 'Warm ginger spice with crisp bubbles.', theme: 'ginger' }
    };

    var product = productData[sku];
    if (!product) {
      product = { name: 'Product Not Found', price: 0, desc: 'We could not locate this item. Browse the catalogue.', theme: 'oz' };
    }

    var nameEl = $('#p-name');
    var descEl = $('#p-desc');
    var priceEl = $('#p-price');
    var artEl = $('#product-art');
    var addBtn = $('#p-add');
    if (nameEl) nameEl.textContent = product.name;
    if (descEl) descEl.textContent = product.desc;
    if (priceEl) priceEl.textContent = '$' + product.price.toFixed(2);
    if (artEl) {
      artEl.className = 'product-art ' + product.theme;
    }
    if (addBtn) {
      addBtn.setAttribute('data-sku', sku);
      addBtn.setAttribute('data-name', product.name);
      addBtn.setAttribute('data-price', String(product.price));
    }

    bindAddToCart(productDetail);
  }
})();