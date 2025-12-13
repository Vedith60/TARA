// Tara Computers – Shared JS

// ---- Footer year ----
document.querySelectorAll('#year').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// ---- Dark mode (Tailwind: .dark on <html> + custom body.dark-theme) ----
const rootEl = document.documentElement;
const bodyEl = document.body;
const darkModeToggle = document.getElementById('darkModeToggle');

function applyThemeFromStorage() {
  const saved = localStorage.getItem('tc-theme');

  if (saved === 'dark') {
    rootEl.classList.add('dark');        // for Tailwind dark:
    bodyEl.classList.add('dark-theme');  // for your CSS variables
  } else if (saved === 'light') {
    rootEl.classList.remove('dark');
    bodyEl.classList.remove('dark-theme');
  }
}

// Apply theme on load
applyThemeFromStorage();

function setTheme(mode) {
  if (mode === 'dark') {
    rootEl.classList.add('dark');
    bodyEl.classList.add('dark-theme');
    localStorage.setItem('tc-theme', 'dark');
  } else {
    rootEl.classList.remove('dark');
    bodyEl.classList.remove('dark-theme');
    localStorage.setItem('tc-theme', 'light');
  }
}

if (darkModeToggle) {
  darkModeToggle.addEventListener('click', () => {
    const isCurrentlyDark =
      rootEl.classList.contains('dark') || bodyEl.classList.contains('dark-theme');

    setTheme(isCurrentlyDark ? 'light' : 'dark');
  });
}


// ---- Mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');

if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNav.classList.add('hidden'));
  });
}

// ---- Page type ----
const pageType = rootEl.getAttribute('data-page');

// Global products data (local copy)
// This data is populated from products.js which is generated from CMS data (_data/products/*.md)
let productsData = [];

// Listen for data ready event (ATTACH FIRST)
document.addEventListener('productsDataLoaded', function (e) {
  productsData = e.detail.products || [];

  if (pageType === 'products') {
    initProductsPage();
  } else if (pageType === 'product-detail') {
    initProductDetailPage();
  } else if (pageType === 'home') {
    initHomePage();
  }
});

// Helper function to initialize products data
function initProductsData() {
  // Check if productsData is already available globally
  if (Array.isArray(window.productsData) && window.productsData.length > 0) {
    productsData = window.productsData;
    onDataLoaded();
  } else {
    // If not available, poll for it
    setTimeout(initProductsData, 100);
  }
}

// Function called when data is loaded
function onDataLoaded() {
  const event = new CustomEvent('productsDataLoaded', {
    detail: { products: productsData }
  });
  document.dispatchEvent(event);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProductsData);
} else {
  initProductsData();
}

// ---- Helper: price formatter ----
function formatPrice(num) {
  return '₹' + num.toLocaleString('en-IN');
}

// ---- Wishlist / favourite toggle (UI only) ----
function attachWishlistHandlers(scope = document) {
  scope.querySelectorAll('.wishlist-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('active');
    });
  });
}

attachWishlistHandlers();

// ---------------- Products Page ----------------
function initProductsPage() {
  if (!productsData || productsData.length === 0) {
    setTimeout(initProductsPage, 100);
    return;
  }

  const categoryList = document.getElementById('categoryList');
  const brandFilter = document.getElementById('brandFilter');
  const priceFilter = document.getElementById('priceFilter');
  const priceFilterValue = document.getElementById('priceFilterValue');
  const ratingFilter = document.getElementById('ratingFilter');
  const inStockFilter = document.getElementById('inStockFilter');
  const typeFilter = document.getElementById('typeFilter');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');

  const productSearch =
    document.getElementById('productSearch') ||
    document.getElementById('productSearchMobile');

  const productsGrid = document.getElementById('productsGrid');
  const resultCount = document.getElementById('resultCount');

  const gridViewBtn = document.getElementById('gridViewBtn');
  const listViewBtn = document.getElementById('listViewBtn');

  if (
    !categoryList ||
    !brandFilter ||
    !priceFilter ||
    !ratingFilter ||
    !inStockFilter ||
    !typeFilter ||
    !productsGrid ||
    !resultCount
  ) {
    return;
  }

  let currentCategory = 'Laptops';

  const hash = window.location.hash.substring(1);
  if (hash) {
    currentCategory = hash;
  }

  // Category click handling (sidebar only)
  const categoryItems = categoryList.querySelectorAll('li[data-category]');

  categoryItems.forEach((item) => {
    item.addEventListener('click', () => {
      // remove active from all items in the sidebar list
      categoryList.querySelectorAll('li').forEach((el) => el.classList.remove('active'));

      // add active to the clicked one
      item.classList.add('active');

      // update category + rerender
      currentCategory = item.dataset.category;
      populateBrandFilter();
      renderProducts();
    });
  });



  function populateBrandFilter() {
    const brands = Array.from(
      new Set(productsData.filter((p) => p.category === currentCategory).map((p) => p.brand))
    ).sort();

    brandFilter.innerHTML = '<option value="">All brands</option>';
    brands.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b;
      opt.textContent = b;
      brandFilter.appendChild(opt);
    });
  }

  function renderProducts() {
    const maxPrice = Number(priceFilter.value || 120000);
    const minRating = Number(ratingFilter.value || 0);
    const brand = brandFilter.value;
    const search = (productSearch?.value || '').toLowerCase();
    const type = typeFilter.value;
    const onlyInStock = inStockFilter.checked;

    let filtered = productsData.filter((p) => p.category === currentCategory);

    filtered = filtered.filter((p) => p.price <= maxPrice);
    if (minRating) filtered = filtered.filter((p) => p.rating >= minRating);
    if (brand) filtered = filtered.filter((p) => p.brand === brand);
    if (type) filtered = filtered.filter((p) => p.type === type);
    if (onlyInStock) filtered = filtered.filter((p) => p.inStock);

    if (search) {
      filtered = filtered.filter((p) => {
        const meta = p.meta || '';
        const desc = p.description || '';
        const brandText = p.brand || '';
        return (
          p.name.toLowerCase().includes(search) ||
          meta.toLowerCase().includes(search) ||
          brandText.toLowerCase().includes(search) ||
          desc.toLowerCase().includes(search)
        );
      });
    }

    resultCount.textContent = `Showing ${filtered.length} product${
      filtered.length !== 1 ? 's' : ''
    }`;

    productsGrid.innerHTML = '';

    filtered.forEach((p) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.dataset.productId = p.id;

      const inStockBadge = p.inStock ? 'In stock' : 'Out of stock';

      const desc =
        p.description ||
        `The ${p.name} is a high-quality ${p.type.toLowerCase()} from ${p.brand}. It comes with ${(p.meta || '').toLowerCase()}.`;

      let features = [];
      if (Array.isArray(p.features) && p.features.length) {
        features = p.features;
      } else if (p.meta) {
        features = p.meta
          .split('•')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 3);
      }

      const featuresHtml = features.map((f) => `<li>${f}</li>`).join('');

      card.innerHTML = `
        <span class="badge">${p.brand}</span>
        <button class="wishlist-btn" type="button">
          <i class="fa-regular fa-heart"></i>
        </button>
        <div class="product-thumb" data-bg="${p.image}"></div>
        <h3>${p.name}</h3>
        <p class="product-meta">${p.meta}</p>
        <p class="small muted">
          <span>${p.type}</span> • <span>${inStockBadge}</span> • <span>${p.rating.toFixed(1)}★</span>
        </p>
        <div class="product-bottom">
          <div>
            <span class="price">${formatPrice(p.price)}</span>
          </div>
          <button class="btn-sm">View Details</button>
        </div>
      `;

      card.addEventListener('click', () => {
        window.location.href = `product-detail.html?id=${encodeURIComponent(p.id)}`;
      });

      productsGrid.appendChild(card);
    });

    attachWishlistHandlers(productsGrid);

    // WhatsApp "View Details" -> enquiry
    productsGrid.querySelectorAll('.product-card[data-product-id]').forEach((card) => {
      const productId = card.getAttribute('data-product-id');
      if (!productId) return;

      const viewDetailsBtn = card.querySelector('.btn-sm');
      if (!viewDetailsBtn) return;

      viewDetailsBtn.addEventListener('click', (e) => {
        e.stopPropagation();

        const product = productsData.find((p) => p.id === productId);
        if (!product) return;

        const message = `Hello, I'm interested in purchasing: ${product.name}\n\nProduct Details:\n- Category: ${product.category}\n- Brand: ${product.brand}\n- Type: ${product.type}\n- Price: ${formatPrice(
          product.price
        )}\n- Specifications: ${
          product.meta
        }\n\nPlease let me know the availability and next steps for the purchase.`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/919912464656?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
      });
    });
    
    // Re-initialize lazy loading after rendering products
    setTimeout(lazyLoadImages, 100);
  }

  // Filter events
  [brandFilter, ratingFilter, typeFilter, inStockFilter].forEach((el) =>
    el.addEventListener('change', renderProducts)
  );

  if (priceFilter && priceFilterValue) {
    const updatePriceLabel = () => {
      const val = Number(priceFilter.value || 0);
      priceFilterValue.textContent = `₹${val.toLocaleString('en-IN')}`;
    };
    priceFilter.addEventListener('input', () => {
      updatePriceLabel();
      renderProducts();
    });
    updatePriceLabel();
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      brandFilter.value = '';
      priceFilter.value = '120000';
      ratingFilter.value = '';
      inStockFilter.checked = false;
      typeFilter.value = '';
      if (productSearch) productSearch.value = '';
      renderProducts();
    });
  }

  if (productSearch) {
    let searchTimeout;
    productSearch.addEventListener('input', () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(renderProducts, 200);
    });
  }

  if (gridViewBtn && listViewBtn && productsGrid) {
    gridViewBtn.addEventListener('click', () => {
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
      productsGrid.style.display = 'grid';
    });
    listViewBtn.addEventListener('click', () => {
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
      productsGrid.style.display = 'block';
    });
  }

  // Initial setup: set active in the sidebar list
  const activeCategoryItem = categoryList.querySelector(
    `li[data-category="${currentCategory}"]`
  );
  if (activeCategoryItem) {
    categoryList.querySelectorAll('li').forEach((el) => el.classList.remove('active'));
    activeCategoryItem.classList.add('active');
  }


  populateBrandFilter();
  renderProducts();
}

// ---------------- Product Detail Page ----------------
function initProductDetailPage() {
  if (!productsData || productsData.length === 0) {
    setTimeout(initProductDetailPage, 100);
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  const product = productsData.find((p) => p.id === productId);

  if (!product) {
    window.location.href = 'products.html';
    return;
  }

  const breadcrumbName = document.getElementById('breadcrumbProductName');
  const detailName = document.getElementById('detailName');
  const detailShortMeta = document.getElementById('detailShortMeta');
  const detailStars = document.getElementById('detailStars');
  const detailRatingText = document.getElementById('detailRatingText');
  const detailAvailability = document.getElementById('detailAvailability');
  const detailPrice = document.getElementById('detailPrice');
  const detailPriceNote = document.getElementById('detailPriceNote');
  const detailCategory = document.getElementById('detailCategory');
  const detailType = document.getElementById('detailType');
  const detailBrand = document.getElementById('detailBrand');
  const detailDescriptionText = document.getElementById('detailDescriptionText');
  const detailFeaturesList = document.getElementById('detailFeaturesList');
  const reviewSummaryScore = document.getElementById('reviewSummaryScore');
  const reviewSummaryStars = document.getElementById('reviewSummaryStars');
  const reviewSummaryCount = document.getElementById('reviewSummaryCount');
  const relatedProductsContainer = document.getElementById('relatedProducts');

  const mainImage = document.getElementById('mainImage');
  const thumbnailsContainer = document.getElementById('thumbnailsContainer');

  const starStr =
    '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

  if (breadcrumbName) breadcrumbName.textContent = product.name;
  if (detailName) detailName.textContent = product.name;
  if (detailShortMeta) detailShortMeta.textContent = product.meta || '';
  if (detailStars) detailStars.textContent = starStr;
  if (detailRatingText) detailRatingText.textContent = `${product.rating.toFixed(1)} out of 5`;
  if (detailAvailability) {
    detailAvailability.textContent = product.inStock ? 'In stock' : 'Out of stock';
    detailAvailability.className = product.inStock
      ? 'inline-flex items-center rounded-full px-2.5 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 text-xs'
      : 'inline-flex items-center rounded-full px-2.5 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 text-xs';
  }
  if (detailPrice) detailPrice.textContent = formatPrice(product.price);
  if (detailPriceNote) {
    detailPriceNote.textContent = product.inStock ? 'Price inclusive of all taxes' : '';
  }
  if (detailCategory) detailCategory.textContent = product.category;
  if (detailType) detailType.textContent = product.type;
  if (detailBrand) detailBrand.textContent = product.brand;

  // Description – custom first, fallback to auto
  if (detailDescriptionText) {
    if (product.description && product.description.trim() !== '') {
      detailDescriptionText.textContent = product.description;
    } else {
      const metaText = product.meta ? product.meta.toLowerCase() : '';
      detailDescriptionText.textContent =
        `The ${product.name} is a high-quality ${product.type.toLowerCase()} from ${product.brand}. ` +
        `It comes with ${metaText} and is perfect for your needs.`;
    }
  }

  // Features – custom first, fallback to meta split
  if (detailFeaturesList) {
    detailFeaturesList.innerHTML = '';

    let features = [];
    if (Array.isArray(product.features) && product.features.length > 0) {
      features = product.features;
    } else if (product.meta) {
      features = product.meta
        .split('•')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    features.forEach((feat) => {
      const li = document.createElement('li');
      li.textContent = feat;
      detailFeaturesList.appendChild(li);
    });
  }

  // Photo gallery functionality
  if (mainImage && thumbnailsContainer && product.images) {
    // Set the main image with lazy loading
    mainImage.dataset.src = product.images[0];
    mainImage.alt = product.name;
    mainImage.classList.add('lazy');
    
    // Create thumbnails
    thumbnailsContainer.innerHTML = '';
    product.images.forEach((imgSrc, index) => {
      const thumb = document.createElement('div');
      thumb.className = `size-10 rounded-md cursor-pointer border-2 ${index === 0 ? 'border-white' : 'border-transparent'} bg-cover bg-center lazy-bg`;
      thumb.dataset.bg = imgSrc;
      thumb.addEventListener('click', () => {
        mainImage.dataset.src = imgSrc;
        // Reset image to trigger lazy loading
        mainImage.src = '';
        // Update active thumbnail
        document.querySelectorAll('#thumbnailsContainer div').forEach((t, i) => {
          t.className = `size-10 rounded-md cursor-pointer border-2 ${i === index ? 'border-white' : 'border-transparent'} bg-cover bg-center lazy-bg`;
        });
      });
      thumbnailsContainer.appendChild(thumb);
    });
  }

  // Reviews summary + list
  function renderReviews() {
    if (reviewSummaryScore) reviewSummaryScore.textContent = product.rating.toFixed(1);
    if (reviewSummaryStars) reviewSummaryStars.textContent = starStr;

    const reviewCount = product.reviews ? product.reviews.length : 0;
    if (reviewSummaryCount) {
      reviewSummaryCount.textContent =
        reviewCount > 0
          ? `Based on ${reviewCount} review${reviewCount !== 1 ? 's' : ''}`
          : 'No reviews yet';
    }

    // Use the second column review container (the one already in HTML)
    const reviewsContainer = document.querySelector(
      'section:nth-of-type(2) > div:last-child'
    );
    if (!reviewsContainer) return;

    // Remove existing articles except heading
    const heading = reviewsContainer.querySelector('h2');
    reviewsContainer.innerHTML = '';
    if (heading) reviewsContainer.appendChild(heading);

    if (!product.reviews || product.reviews.length === 0) {
      const noReviews = document.createElement('p');
      noReviews.className = 'text-gray-500 dark:text-gray-400 text-sm mt-2';
      noReviews.textContent = 'No reviews yet. Be the first to review this product!';
      reviewsContainer.appendChild(noReviews);
      return;
    }

    product.reviews.forEach((review) => {
      const reviewElement = document.createElement('article');
      reviewElement.className =
        'rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-800 p-4 text-sm';

      const nameParts = review.userName.split(' ');
      const initials = nameParts.map((part) => part.charAt(0).toUpperCase()).join('');
      const fullStars = '★'.repeat(review.rating);
      const emptyStars = '☆'.repeat(5 - review.rating);

      reviewElement.innerHTML = `
        <div class="flex items-center justify-between mb-1">
          <div class="flex items-center gap-2">
            <div class="flex items-center justify-center size-8 rounded-full bg-primary/10 text-xs font-semibold text-primary">
              ${initials}
            </div>
            <div>
              <p class="font-semibold text-sm">${review.userName}</p>
              <p class="text-[11px] text-gray-500 dark:text-gray-400">Verified purchase</p>
            </div>
          </div>
          <div class="flex items-center gap-1 text-yellow-500 text-xs">
            ${fullStars}${emptyStars}
          </div>
        </div>
        <p class="text-gray-600 dark:text-gray-300 mt-2">
          ${review.comment}
        </p>
        <p class="text-[11px] text-gray-500 dark:text-gray-400 mt-2">
          Posted on ${new Date(review.date).toLocaleDateString()}
        </p>
      `;

      reviewsContainer.appendChild(reviewElement);
    });
  }

  renderReviews();

  // Related products (same category)
  if (relatedProductsContainer) {
    const related = productsData
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 3);

    relatedProductsContainer.innerHTML = '';

    related.forEach((p) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.dataset.productId = p.id;

      card.innerHTML = `
        <span class="badge">${p.brand}</span>
        <button class="wishlist-btn" type="button">
          <i class="fa-regular fa-heart"></i>
        </button>
        <div class="product-thumb" data-bg="${p.image}"></div>
        <h3>${p.name}</h3>
        <p class="product-meta">${p.meta || ''}</p>
        <div class="product-bottom">
          <div>
            <span class="price">${formatPrice(p.price)}</span>
          </div>
          <button class="btn-sm">View</button>
        </div>
      `;

      card.addEventListener('click', () => {
        window.location.href = `product-detail.html?id=${encodeURIComponent(p.id)}`;
      });

      relatedProductsContainer.appendChild(card);
    });

    attachWishlistHandlers(relatedProductsContainer);
  }

  // WhatsApp button functionality
  const whatsappBtn = document.getElementById('whatsappBtn');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const message = `Hello, I'm interested in purchasing: ${product.name}\n\nProduct Details:\n- Category: ${product.category}\n- Brand: ${product.brand}\n- Type: ${product.type}\n- Price: ${formatPrice(
        product.price
      )}\n- Specifications: ${
        product.meta
      }

My contact details:
- Name: [Please enter your name]
- Phone: [Please enter your phone number]
- Email: [Please enter your email]

Please let me know the availability and next steps for the purchase.`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/919912464656?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
    });
  }

}

// ---------------- Home Page ----------------
function initHomePage() {
  function initDealCards() {
    document.querySelectorAll('.product-card[data-product-id]').forEach((card) => {
      const productId = card.getAttribute('data-product-id');
      if (!productId) return;

      const whatsappBtn = card.querySelector('.wishlist-btn');

      if (whatsappBtn) {
        whatsappBtn.addEventListener('click', (e) => {
          e.stopPropagation();

          const product = productsData.find((p) => p.id === productId);
          if (!product) return;

          const message = `Hello, I'm interested in purchasing: ${product.name}\n\nProduct Details:\n- Category: ${product.category}\n- Brand: ${product.brand}\n- Type: ${product.type}\n- Price: ${formatPrice(
            product.price
          )}\n- Specifications: ${
            product.meta
          }\n\nPlease let me know the availability and next steps for the purchase.`;

          const encodedMessage = encodeURIComponent(message);
          const whatsappUrl = `https://wa.me/919912464656?text=${encodedMessage}`;
          window.open(whatsappUrl, '_blank');
        });
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('.wishlist-btn')) return;
        window.location.href = `product-detail.html?id=${encodeURIComponent(productId)}`;
      });
    });
  }

  if (productsData && productsData.length > 0) {
    initDealCards();
  } else {
    document.addEventListener('productsDataLoaded', initDealCards);
  }
}

// ---- Contact Page WhatsApp Button ----
if (pageType === 'contact') {
  const whatsappContactBtn = document.getElementById('whatsappContactBtn');
  if (whatsappContactBtn) {
    whatsappContactBtn.addEventListener('click', () => {
      const name = document.querySelector('input[type="text"]').value || '[Name not provided]';
      const phone = document.querySelector('input[type="tel"]').value || '[Phone not provided]';
      const email = document.querySelector('input[type="email"]').value || '[Email not provided]';
      const message = document.querySelector('textarea').value || '[No message provided]';

      const whatsappMessage = `Hello, I'd like to get in touch with Tara Computers.\n\nMy details:\n- Name: ${name}\n- Phone: ${phone}\n- Email: ${email}\n\nMessage:\n${message}`;

      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/919912464656?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
    });
  }
}

// Register service worker for caching
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('Service Worker registered with scope:', registration.scope);
      })
      .catch((error) => {
        console.log('Service Worker registration failed:', error);
      });
  });
}

// Preload critical images function
function preloadCriticalImages() {
  // Preload logo and hero images
  const criticalImages = [
    // Add paths to critical images that should load immediately
  ];
  
  criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

// Call preload function
preloadCriticalImages();

// Lazy loading utility function
function lazyLoadImages() {
  // Check if Intersection Observer is supported
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          
          // Handle regular images
          if (element.tagName === 'IMG' && element.dataset.src) {
            element.src = element.dataset.src;
            element.removeAttribute('data-src');
            element.classList.add('loaded');
          }
          // Handle background images
          else if (element.dataset.bg) {
            element.style.backgroundImage = `url('${element.dataset.bg}')`;
            element.removeAttribute('data-bg');
            element.classList.add('loaded');
          }
          
          observer.unobserve(element);
        }
      });
    }, {
      rootMargin: '50px 0px' // Load images 50px before they come into view
    });

    // Observe all images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
    
    // Observe all elements with data-bg attribute
    document.querySelectorAll('[data-bg]').forEach(el => {
      imageObserver.observe(el);
    });
  } else {
    // Fallback for browsers that don't support Intersection Observer
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      img.classList.add('loaded');
    });
    
    document.querySelectorAll('[data-bg]').forEach(el => {
      el.style.backgroundImage = `url('${el.dataset.bg}')`;
      el.removeAttribute('data-bg');
      el.classList.add('loaded');
    });
  }
}

// Call lazy loading after DOM content is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', lazyLoadImages);
} else {
  lazyLoadImages();
}
