// =============================================
// DATA (Mock Database)
// =============================================
const products = [
    {
        id: 1,
        name: 'ماسح الباركود اللاسلكي المحترف Zebra DS3678',
        brand: 'Zebra',
        price: 1250,
        originalPrice: 1500,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
        rating: 4.5,
        reviews: 128,
        badge: 'الأكثر مبيعاً',
        stock: 15,
        description: 'ماسح باركود لاسلكي متطور بتقنية 2D، نطاق مسح يصل إلى 30 متر، مقاوم للصدمات والماء بتصنيف IP67. مثالي للمستودعات وتجارة التجزئة.',
        specs: { 'نوع المسح': 'ثنائي الأبعاد (2D)', 'التوصيل': 'بلوتوث، USB', 'نطاق المسح': '30 متر', 'مقاومة الماء': 'IP67' }
    },
    {
        id: 2,
        name: 'ماسح الباركود الصناعي Honeywell Granit 1981i',
        brand: 'Honeywell',
        price: 2100,
        originalPrice: 2500,
        image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&h=400&fit=crop',
        rating: 4.8,
        reviews: 89,
        badge: 'صناعي',
        stock: 8,
        description: 'ماسح باركود صناعي فائق التحمل للبيئات القاسية، يقرأ جميع أنواع الرموز بما فيها الرموز التالفة.',
        specs: { 'نوع المسح': 'ثنائي الأبعاد (2D)', 'التوصيل': 'USB، Serial', 'مقاومة السقوط': '2.5 متر' }
    },
    {
        id: 3,
        name: 'طابعة الفواتير الحرارية Epson TM-T88VI',
        brand: 'Epson',
        price: 750,
        originalPrice: 900,
        image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&h=400&fit=crop',
        rating: 4.6,
        reviews: 234,
        badge: 'خصم 17%',
        stock: 20,
        description: 'طابعة فواتير حرارية سريعة وموثوقة، سرعة طباعة 350 مم/ثانية. الخيار الأمثل للمطاعم والمتاجر.',
        specs: { 'نوع الطباعة': 'حرارية مباشرة', 'سرعة الطباعة': '350 مم/ثانية', 'عرض الورق': '80 مم' }
    },
    {
        id: 4,
        name: 'درج النقدية المهنية Posiflex CR-4000',
        brand: 'Posiflex',
        price: 320,
        originalPrice: 380,
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=400&fit=crop',
        rating: 4.3,
        reviews: 67,
        badge: null,
        stock: 12,
        description: 'درج نقدية فولاذي متين مع قفل أمان، 8 فتحات للأوراق و5 للعملات.',
        specs: { 'المادة': 'فولاذ مقوى', 'عدد الفتحات': '13' }
    },
    {
        id: 5,
        name: 'ماسح الباركود اليدوي Datalogic QuickScan',
        brand: 'Datalogic',
        price: 450,
        originalPrice: 550,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
        rating: 4.1,
        reviews: 145,
        badge: 'قيمة ممتازة',
        stock: 30,
        description: 'ماسح باركود يدوي خفيف الوزن ومريح للاستخدام الطويل.',
        specs: { 'نوع المسح': 'خطي (1D)', 'التوصيل': 'USB' }
    }
];

// =============================================
// STATE MANAGEMENT (LocalStorage)
// =============================================
function getCart() {
    const cart = localStorage.getItem('scanpro_cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('scanpro_cart', JSON.stringify(cart));
    updateCartUI();
}

// =============================================
// DOM ELEMENTS
// =============================================
const elements = {
    mobileMenu: document.getElementById('mobileMenu'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    closeMobileMenu: document.getElementById('closeMobileMenu'),
    overlay: document.getElementById('overlay'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartBtn: document.getElementById('cartBtn'),
    closeCart: document.getElementById('closeCart'),
    cartItems: document.getElementById('cartItems'),
    cartCount: document.getElementById('cartCount'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    notification: document.getElementById('notification'),
    notificationText: document.getElementById('notificationText'),
    productPageModal: document.getElementById('productPageModal'),
    closeProductPage: document.getElementById('closeProductPage'),
    backToTop: document.getElementById('backToTopBtn') || document.getElementById('backToTop'),
    heroSlides: document.querySelectorAll('.hero-slide'),
    heroIndicators: document.querySelectorAll('.hero-indicator'),
    heroPrev: document.getElementById('heroPrev'),
    heroNext: document.getElementById('heroNext')
};

// =============================================
// UI RENDERING
// =============================================

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let html = '';
    for (let i = 0; i < fullStars; i++) html += '<i class="fas fa-star text-yellow-400 text-sm"></i>';
    if (halfStar) html += '<i class="fas fa-star-half-alt text-yellow-400 text-sm"></i>';
    for (let i = 0; i < (5 - fullStars - (halfStar ? 1 : 0)); i++) html += '<i class="far fa-star text-gray-300 text-sm"></i>';
    return html;
}

function renderProductsGrid(containerId, productList) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    
    grid.innerHTML = productList.map(product => `
        <div class="product-card bg-white rounded-lg border border-gray-200 overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow" onclick="openProductPage(${product.id})">
            <div class="relative p-4 bg-white">
                ${product.badge ? `<span class="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded z-10">${product.badge}</span>` : ''}
                <img src="${product.image}" alt="${product.name}" class="w-full h-40 object-contain mx-auto">
            </div>
            <div class="p-4">
                <h4 class="text-sm font-medium line-clamp-2 mb-2 min-h-[40px]">${product.name}</h4>
                <div class="flex items-center gap-1 mb-2">
                    ${renderStars(product.rating)}
                    <span class="text-gray-400 text-xs">(${product.reviews})</span>
                </div>
                <div class="flex items-center gap-2 mb-3">
                    <span class="text-lg font-bold text-orange-600">${product.price} ر.س</span>
                    ${product.originalPrice ? `<span class="text-gray-400 text-sm line-through">${product.originalPrice}</span>` : ''}
                </div>
                <button class="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-md text-sm font-medium transition-colors" onclick="event.stopPropagation(); addToCart(${product.id})">
                    <i class="fas fa-shopping-cart ml-1"></i> أضف للسلة
                </button>
            </div>
        </div>
    `).join('');
}

function updateCartUI() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    // Update Badges & Totals
    if (elements.cartCount) {
        elements.cartCount.textContent = count;
        elements.cartCount.classList.toggle('hidden', count === 0);
    }
    if (elements.cartSubtotal) elements.cartSubtotal.textContent = total.toLocaleString('ar-SA') + ' ر.س';

    // Render Items in Drawer
    if (!elements.cartItems) return;
    
    if (cart.length === 0) {
        elements.cartItems.innerHTML = `<div class="text-center py-12"><p class="text-gray-500">سلة التسوق فارغة</p></div>`;
        return;
    }

    elements.cartItems.innerHTML = cart.map(item => `
        <div class="flex gap-3 py-4 border-b border-gray-100">
            <img src="${item.image}" class="w-16 h-16 object-cover rounded">
            <div class="flex-1">
                <h4 class="text-xs font-medium line-clamp-1">${item.name}</h4>
                <p class="text-orange-600 font-bold text-sm">${item.price} ر.س</p>
                <div class="flex items-center gap-2 mt-2">
                    <button class="w-6 h-6 border rounded" onclick="updateCartQty(${item.id}, ${item.qty - 1})">-</button>
                    <span>${item.qty}</span>
                    <button class="w-6 h-6 border rounded" onclick="updateCartQty(${item.id}, ${item.qty + 1})">+</button>
                    <button class="text-red-500 mr-auto" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}

// =============================================
// LOGIC FUNCTIONS
// =============================================

function addToCart(productId, qty = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: qty });
    }

    saveCart(cart);
    showNotification(product.name);
}

function updateCartQty(productId, newQty) {
    let cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (item) {
        if (newQty < 1) return removeFromCart(productId);
        item.qty = newQty;
        saveCart(cart);
    }
}

function removeFromCart(productId) {
    let cart = getCart().filter(item => item.id !== productId);
    saveCart(cart);
}

function showNotification(productName) {
    if (!elements.notification) return;
    elements.notificationText.textContent = productName;
    elements.notification.classList.add('show');
    setTimeout(() => elements.notification.classList.remove('show'), 3000);
}

// =============================================
// PRODUCT MODAL LOGIC
// =============================================

function openProductPage(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !elements.productPageModal) return;

    const content = document.getElementById('productPageContent');
    content.innerHTML = `
        <div class="grid lg:grid-cols-2 gap-8 py-4">
            <div>
                <img src="${product.image}" class="w-full h-80 object-contain bg-white rounded-lg border">
            </div>
            <div>
                <h1 class="text-2xl font-bold mb-2">${product.name}</h1>
                <div class="flex items-center gap-2 mb-4">${renderStars(product.rating)} <span class="text-gray-400">(${product.reviews} تقييم)</span></div>
                <div class="text-3xl font-bold text-orange-600 mb-4">${product.price} ر.س</div>
                <p class="text-gray-600 mb-6">${product.description}</p>
                <div class="flex items-center gap-4 mb-6">
                    <input type="number" id="modalQty" value="1" min="1" class="w-16 border rounded p-2 text-center">
                    <button class="flex-1 bg-orange-600 text-white py-3 rounded-lg font-bold" onclick="addToCartFromModal(${product.id})">إضافة للسلة</button>
                </div>
                <div class="border-t pt-4">
                    <h3 class="font-bold mb-2">المواصفات:</h3>
                    <table class="w-full text-sm">
                        ${Object.entries(product.specs).map(([k, v]) => `<tr><td class="py-1 text-gray-500">${k}</td><td>${v}</td></tr>`).join('')}
                    </table>
                </div>
            </div>
        </div>
    `;

    elements.productPageModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function addToCartFromModal(id) {
    const qty = parseInt(document.getElementById('modalQty').value) || 1;
    addToCart(id, qty);
    elements.productPageModal.classList.add('hidden');
    document.body.style.overflow = '';
}

// =============================================
// HERO CAROUSEL
// =============================================
let currentSlide = 0;
function showSlide(index) {
    if (!elements.heroSlides.length) return;
    if (index < 0) index = elements.heroSlides.length - 1;
    if (index >= elements.heroSlides.length) index = 0;
    currentSlide = index;

    elements.heroSlides.forEach((s, i) => s.classList.toggle('active', i === index));
    elements.heroIndicators.forEach((ind, i) => ind.classList.toggle('bg-white', i === index));
}

// =============================================
// INITIALIZATION & EVENTS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    // Renders
    renderProductsGrid('productsGrid', products);
    renderProductsGrid('dealsGrid', products.slice(0, 4));
    updateCartUI();

    // Carousel Auto-play
    if (elements.heroSlides.length) setInterval(() => showSlide(currentSlide + 1), 5000);

    // Mobile Menu Events
    elements.mobileMenuToggle?.addEventListener('click', () => {
        elements.mobileMenu.classList.add('open');
        elements.overlay.classList.add('active');
    });

    // Cart Drawer Events
    elements.cartBtn?.addEventListener('click', () => {
        elements.cartDrawer.classList.add('open');
        elements.overlay.classList.add('active');
    });

    // Global Close Events
    const closeAll = () => {
        elements.mobileMenu?.classList.remove('open');
        elements.cartDrawer?.classList.remove('open');
        elements.overlay?.classList.remove('active');
        elements.productPageModal?.classList.add('hidden');
        document.body.style.overflow = '';
    };

    [elements.closeMobileMenu, elements.closeCart, elements.overlay, elements.closeProductPage].forEach(btn => {
        btn?.addEventListener('click', closeAll);
    });

    // Back to Top
    window.addEventListener('scroll', () => {
        if (elements.backToTop) {
            elements.backToTop.classList.toggle('opacity-100', window.scrollY > 300);
            elements.backToTop.classList.toggle('opacity-0', window.scrollY <= 300);
        }
    });

    elements.backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
});

// Keyboard Support
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.getElementById('overlay').click(); });