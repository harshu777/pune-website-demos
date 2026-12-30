const WA_NUMBER = '919370249155';

const PRODUCTS = [
  {
    title: 'Hand Block Cotton Quilt',
    cat: 'quilts',
    catLabel: 'Quilts & Dohars',
    spec: 'Jaipur Hand-Block · Winter/AC',
    tag: 'Signature Piece',
    price: 4000,
    mrp: 6999,
    img: './assets/editorial-quilt-bed.jpg',
    crop: false,
    url: 'https://www.thegratitudeproject.in/products/hand-block-quilt',
  },
  {
    title: '120/120 Premium Bedsheet',
    cat: 'bedding',
    catLabel: 'Bed Linen',
    spec: '120×120 Thread · Pure Cotton',
    tag: 'Studio Favorite',
    price: 2100,
    mrp: 3499,
    img: './assets/bedsheet-hero.webp',
    crop: false,
    url: 'https://www.thegratitudeproject.in/products/120-120-bedsheet',
  },
  {
    title: '3D Breathable AC Dohar',
    cat: 'quilts',
    catLabel: 'Quilts & Dohars',
    spec: 'Mulmul Soft Layer · All Season',
    tag: 'Best Seller',
    price: 2100,
    mrp: 3999,
    img: './assets/3d-dohar.jpg',
    crop: true,
    url: 'https://www.thegratitudeproject.in/products/3d-dohar',
  },
  {
    title: 'Indigo Print Discharge (108×108")',
    cat: 'bedding',
    catLabel: 'Bed Linen',
    spec: '108×108" King · Deep Indigo Block',
    tag: 'Artisan Weave',
    price: 1500,
    mrp: 1899,
    img: './assets/indigo-discharge.jpg',
    crop: true,
    url: 'https://www.thegratitudeproject.in/products/indigo-print-discharge-108-108',
  },
  {
    title: 'Albeli Floral Sheet (100×108")',
    cat: 'bedding',
    catLabel: 'Bed Linen',
    spec: '100×108" · Mint & Cobalt Floral',
    tag: '',
    price: 950,
    mrp: 1199,
    img: './assets/albeli.jpg',
    crop: true,
    url: 'https://www.thegratitudeproject.in/products/albeli-100-108',
  },
  {
    title: 'Kantha Blockreen (90×108")',
    cat: 'bedding',
    catLabel: 'Bed Linen',
    spec: '90×108" · Kantha Stitch Motif',
    tag: 'Value Pick',
    price: 900,
    mrp: 1999,
    img: './assets/kantha-blockreen.jpg',
    crop: true,
    url: 'https://www.thegratitudeproject.in/products/blockreen-90-108',
  },
  {
    title: 'Hastakala Medallion (100×108")',
    cat: 'bedding',
    catLabel: 'Bed Linen',
    spec: '100×108" · Slate & Crimson Border',
    tag: '',
    price: 1050,
    mrp: 1299,
    img: './assets/hastakala.jpg',
    crop: true,
    url: 'https://www.thegratitudeproject.in/products/hastakala-100-108',
  },
  {
    title: 'Allure Rose Cotton (93×108")',
    cat: 'bedding',
    catLabel: 'Bed Linen',
    spec: '93×108" · Dusty Rose Geometric',
    tag: '',
    price: 850,
    mrp: 999,
    img: './assets/allure.jpg',
    crop: true,
    url: 'https://www.thegratitudeproject.in/products/allure-93-108',
  },
  {
    title: 'Hotel at Home 250TC Percale',
    cat: 'bedding',
    catLabel: 'Bed Linen',
    spec: '250 Thread Percale · Hotel Crisp',
    tag: 'Hotel Grade',
    price: 999,
    mrp: 1199,
    img: './assets/hotel-home.jpg',
    crop: true,
    url: 'https://www.thegratitudeproject.in/products/hotel-at-home-500-375-linen-house',
  },
  {
    title: 'Organic Bamboo Towel & Robe',
    cat: 'bath-table',
    catLabel: 'Bath & Table',
    spec: 'Towels ₹500 · Bathrobes ₹1,100+',
    tag: 'Plush Bamboo',
    price: 500,
    mrp: 700,
    img: './assets/editorial-bath.jpg',
    crop: false,
    url: 'https://www.thegratitudeproject.in/products/bamboo-towel-1',
  },
  {
    title: '6-Seater Floral Table Cover & Mats',
    cat: 'bath-table',
    catLabel: 'Bath & Table',
    spec: '60×90" Woven Floral · Gift Boxed',
    tag: 'Gift Set',
    price: 2100,
    mrp: 2499,
    img: './assets/table-linen.jpg',
    crop: true,
    url: 'https://www.thegratitudeproject.in/collections/table-linen',
  },
  {
    title: 'Curated Wedding & Corporate Box',
    cat: 'gifting',
    catLabel: 'Bulk Gifting',
    spec: 'Tote, Linen & Bath Hamper Mix',
    tag: 'Custom Order',
    price: 750,
    mrp: 999,
    img: './assets/editorial-gift-hamper.jpg',
    crop: false,
    url: 'https://www.thegratitudeproject.in/collections/bulk-gifting',
  },
];

const grid = document.getElementById('catalogGrid');
const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

function formatINR(num) {
  return `₹${Number(num).toLocaleString('en-IN')}`;
}

function renderCatalog(filter = 'all') {
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);

  grid.innerHTML = list
    .map((p) => {
      const msg = encodeURIComponent(
        `Hi The Gratitude Project, I'd like to enquire / order: ${p.title} (${formatINR(p.price)}) from your catalog.`
      );
      const waHref = `https://wa.me/${WA_NUMBER}?text=${msg}`;
      return `
        <article class="product-card">
          <div class="product-media">
            <img
              src="${p.img}"
              alt="${p.title}"
              loading="lazy"
              style="${p.crop ? 'transform: scale(1.26); object-position: center 32%;' : ''}"
            />
            ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ''}
          </div>
          <div class="product-body">
            <span class="product-cat">${p.catLabel}</span>
            <h3 class="product-name">${p.title}</h3>
            <p class="product-spec">${p.spec}</p>
            <div class="product-price-row">
              <span class="price-now">${formatINR(p.price)}</span>
              <span class="price-mrp">${formatINR(p.mrp)}</span>
            </div>
            <div class="product-actions">
              <a class="btn-wa-sm" href="${waHref}" target="_blank" rel="noopener">Order on WhatsApp</a>
              <a class="btn-link-sm" href="${p.url}" target="_blank" rel="noopener">Store &rarr;</a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCatalog(btn.dataset.filter);
  });
});

document.querySelectorAll('[data-jump-filter]').forEach((card) => {
  card.addEventListener('click', () => {
    const f = card.dataset.jumpFilter;
    const targetBtn = filterBtns.find((b) => b.dataset.filter === f);
    if (targetBtn) targetBtn.click();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });
});

// Interactive Bulk & Wedding Gifting Builder
const builderState = {
  occasion: 'Wedding & Trousseau',
  pairing: 'Tote + 3pc Toiletry Pouch Set',
  range: '₹750 – ₹950 / hamper',
  qty: '15 – 40 hampers',
};

const estimateDisplay = document.getElementById('estimateDisplay');
const bulkWaBtn = document.getElementById('bulkWaBtn');
const giftNote = document.getElementById('giftNote');

function updateBulkQuote() {
  estimateDisplay.textContent = builderState.range;
  const note = giftNote.value.trim();
  const lines = [
    'Hi The Gratitude Project, we would like a Bulk Gifting quote:',
    `• Occasion: ${builderState.occasion}`,
    `• Hamper Pairing: ${builderState.pairing}`,
    `• Estimated Quantity: ${builderState.qty}`,
    note ? `• Note: ${note}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  bulkWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines)}`;
}

document.querySelectorAll('.chip-row').forEach((row) => {
  const group = row.dataset.group;
  const buttons = Array.from(row.querySelectorAll('.chip-btn'));
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      builderState[group] = btn.dataset.val;
      if (btn.dataset.range) builderState.range = btn.dataset.range;
      updateBulkQuote();
    });
  });
});

giftNote.addEventListener('input', updateBulkQuote);

// Mobile nav drawer toggle
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
mobileToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  mobileToggle.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
  });
});

renderCatalog('all');
updateBulkQuote();
