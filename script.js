// Dados das frutas
const fruits = [
    {
        id: 1,
        name: 'Maçã Fuji',
        price: 8.90,
        originalPrice: 12.90,
        image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop&auto=format',
        category: 'apple',
        rating: 4.8,
        reviews: 124,
        description: 'Maçãs Fuji frescas e crocantes, perfeitas para lanches saudáveis.',
        stock: 50,
        featured: true
    },
    {
        id: 2,
        name: 'Banana Branca',
        price: 5.50,
        originalPrice: 7.90,
        image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop&auto=format',
        category: 'banana',
        rating: 4.6,
        reviews: 98,
        description: 'Bananas maduras e doces, ideais para smoothies e sobremesas.',
        stock: 30,
        featured: false
    },
    {
        id: 3,
        name: 'Laranja Lima',
        price: 6.80,
        originalPrice: 9.50,
        image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=300&fit=crop&auto=format',
        category: 'orange',
        rating: 4.7,
        reviews: 87,
        description: 'Laranjas suculentas e refrescantes, perfeitas para sucos naturais.',
        stock: 40,
        featured: false
    },
    {
        id: 4,
        name: 'Manga Palmer',
        price: 12.90,
        originalPrice: 18.50,
        image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop&auto=format',
        category: 'mango',
        rating: 4.9,
        reviews: 156,
        description: 'Mangas maduras e doces, excelentes para saladas de frutas.',
        stock: 25,
        featured: true
    },
    {
        id: 5,
        name: 'Uva Thompson',
        price: 15.80,
        originalPrice: 22.00,
        image: 'data:image/jpeg;base64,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',
        category: 'grape',
        rating: 4.5,
        reviews: 76,
        description: 'Uvas verdes sem sementes, perfeitas para lanches e queijos.',
        stock: 20,
        featured: false
    },
    {
        id: 6,
        name: 'Morango Orgânico',
        price: 18.90,
        originalPrice: 25.00,
        image: 'https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=400&h=300&fit=crop&auto=format',
        category: 'strawberry',
        rating: 4.8,
        reviews: 203,
        description: 'Morangos orgânicos frescos, ideais para sobremesas e smoothies.',
        stock: 15,
        featured: true
    },
    {
        id: 7,
        name: 'Abacaxi Pérola',
        price: 9.80,
        originalPrice: 14.00,
        image: 'https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?w=400&h=300&fit=crop&auto=format',
        category: 'pineapple',
        rating: 4.4,
        reviews: 67,
        description: 'Abacaxis doces e suculentos, perfeitos para sucos e churrasco.',
        stock: 18,
        featured: false
    },
    {
        id: 8,
        name: 'Kiwi Hayward',
        price: 7.50,
        originalPrice: 11.00,
        image: 'data:image/jpeg;base64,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',
        category: 'kiwi',
        rating: 4.6,
        reviews: 92,
        description: 'Kiwis frescos e ricos em vitamina C, excelentes para saladas.',
        stock: 22,
        featured: false
    }
];

// Categorias
const categories = [
    { id: 'all', name: 'Todas', icon: 'F' },
    { id: 'apple', name: 'Maçãs', icon: '🍎' },
    { id: 'banana', name: 'Bananas', icon: '🍌' },
    { id: 'orange', name: 'Laranjas', icon: '🍊' },
    { id: 'mango', name: 'Mangas', icon: '🥭' },
    { id: 'grape', name: 'Uvas', icon: '🍇' },
    { id: 'strawberry', name: 'Morangos', icon: '🍓' },
    { id: 'pineapple', name: 'Abacaxis', icon: '🍍' },
    { id: 'kiwi', name: 'Kiwis', icon: '🥝' }
];

// Estado da aplicação
class AppState {
    constructor() {
        this.cart = [];
        this.favorites = new Set();
        this.selectedCategory = 'all';
        this.searchTerm = '';
        this.isCartOpen = false;
        this.isMobileMenuOpen = false;
        this.currentView = 'grid';
    }
}

const state = new AppState();

// Elementos DOM
const elements = {
    cartBtn: document.getElementById('cartBtn'),
    cartCount: document.getElementById('cartCount'),
    searchInput: document.getElementById('searchInput'),
    menuToggle: document.getElementById('menuToggle'),
    mobileMenu: document.getElementById('mobileMenu'),
    closeMenu: document.getElementById('closeMenu'),
    exploreBtn: document.getElementById('exploreBtn'),
    offerBtn: document.getElementById('offerBtn'),
    categoriesGrid: document.getElementById('categoriesGrid'),
    productsGrid: document.getElementById('productsGrid'),
    productsTitle: document.getElementById('productsTitle'),
    productsCount: document.getElementById('productsCount'),
    cartSidebar: document.getElementById('cartSidebar'),
    closeCart: document.getElementById('closeCart'),
    cartItems: document.getElementById('cartItems'),
    subtotalAmount: document.getElementById('subtotalAmount'),
    totalAmount: document.getElementById('totalAmount'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    overlay: document.getElementById('overlay')
};

// Inicialização
function init() {
    renderCategories();
    renderProducts();
    setupEventListeners();
    loadFromLocalStorage();
    updateCartUI();
}

// Renderizar categorias
function renderCategories() {
    elements.categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card ${state.selectedCategory === category.id ? 'active' : ''}" 
             data-category="${category.id}">
            <div class="category-icon">${category.icon}</div>
            <div class="category-name">${category.name}</div>
        </div>
    `).join('');
}

// Renderizar produtos
function renderProducts() {
    const filteredFruits = filterFruits();

    if (filteredFruits.length === 0) {
        elements.productsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <h3>Nenhuma fruta encontrada</h3>
                <p>Tente ajustar os filtros ou termos de busca</p>
                <button class="btn btn-primary" onclick="clearFilters()" style="margin-top: 16px;">
                    Limpar Filtros
                </button>
            </div>
        `;
    } else {
        elements.productsGrid.className = `products-grid ${state.currentView === 'list' ? 'list-view' : ''}`;

        elements.productsGrid.innerHTML = filteredFruits.map(fruit => {
            const discount = fruit.originalPrice > fruit.price
                ? Math.round(((fruit.originalPrice - fruit.price) / fruit.originalPrice) * 100)
                : 0;

            const isFavorite = state.favorites.has(fruit.id);

            return `
                <div class="product-card" data-id="${fruit.id}">
                    <img src="${fruit.image}" alt="${fruit.name}" class="product-image" 
                         loading="lazy"
                         onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmZGY0Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzE2YTM0YSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZydXRhIEZyZXNjYTwvdGV4dD48L3N2Zz4='">
                    ${discount > 0 ? `<div class="product-badge">-${discount}%</div>` : ''}
                    ${fruit.featured ? `<div class="featured-badge">Destaque</div>` : ''}
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${fruit.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                    <div class="product-content">
                        <h3 class="product-title">${fruit.name}</h3>
                        <p class="product-description">${fruit.description}</p>
                        <div class="product-rating">
                            <div class="stars">
                                ${generateStars(fruit.rating)}
                            </div>
                            <span class="rating-text">${fruit.rating} (${fruit.reviews})</span>
                        </div>
                        <div class="product-price">
                            <span class="price-current">R$ ${fruit.price.toFixed(2)}</span>
                            ${fruit.originalPrice > fruit.price
                    ? `<span class="price-original">R$ ${fruit.originalPrice.toFixed(2)}</span>`
                    : ''
                }
                        </div>
                        <div class="product-stock ${fruit.stock < 10 ? 'low-stock' : ''}">
                            ${fruit.stock} em estoque
                            ${fruit.stock < 10 ? '<i class="fas fa-exclamation-triangle"></i>' : ''}
                        </div>
                        <button class="add-to-cart" data-id="${fruit.id}" ${fruit.stock === 0 ? 'disabled' : ''}>
                            ${fruit.stock === 0 ? 'Indisponível' : 'Adicionar ao Carrinho'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    updateProductsCount(filteredFruits.length);
}

// Filtrar frutas
function filterFruits() {
    return fruits.filter(fruit => {
        const matchesSearch = fruit.name.toLowerCase().includes(state.searchTerm.toLowerCase());
        const matchesCategory = state.selectedCategory === 'all' || fruit.category === state.selectedCategory;
        return matchesSearch && matchesCategory;
    });
}

// Gerar estrelas de avaliação
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    let stars = '';

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }

    return stars;
}

// Atualizar contador de produtos
function updateProductsCount(count) {
    const categoryName = state.selectedCategory === 'all'
        ? 'Todas as Frutas'
        : categories.find(c => c.id === state.selectedCategory)?.name;

    elements.productsTitle.textContent = categoryName;
    elements.productsCount.textContent = `${count} produto${count !== 1 ? 's' : ''}`;
}

// Configurar event listeners
function setupEventListeners() {
    // Navegação
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target.getAttribute('href');
            document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
            scrollToSection(target);
            if (state.isMobileMenuOpen) toggleMobileMenu();
        });
    });

    // Categorias
    elements.categoriesGrid.addEventListener('click', (e) => {
        const categoryCard = e.target.closest('.category-card');
        if (categoryCard) {
            state.selectedCategory = categoryCard.dataset.category;
            renderCategories();
            renderProducts();
            scrollToSection('#products');
        }
    });

    // Produtos
    elements.productsGrid.addEventListener('click', (e) => {
        const favoriteBtn = e.target.closest('.favorite-btn');
        const addToCartBtn = e.target.closest('.add-to-cart');

        if (favoriteBtn) {
            const fruitId = parseInt(favoriteBtn.dataset.id);
            toggleFavorite(fruitId);
        }

        if (addToCartBtn) {
            const fruitId = parseInt(addToCartBtn.dataset.id);
            addToCart(fruitId);
        }
    });

    // View controls
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentView = btn.dataset.view;
            renderProducts();
        });
    });

    // Carrinho
    elements.cartBtn.addEventListener('click', toggleCart);
    elements.closeCart.addEventListener('click', toggleCart);

    // Menu mobile
    elements.menuToggle.addEventListener('click', toggleMobileMenu);
    elements.closeMenu.addEventListener('click', toggleMobileMenu);

    // Busca
    elements.searchInput.addEventListener('input', (e) => {
        state.searchTerm = e.target.value;
        renderProducts();
    });

    // Hero buttons
    elements.exploreBtn.addEventListener('click', () => {
        scrollToSection('#products');
    });

    elements.offerBtn.addEventListener('click', () => {
        state.selectedCategory = 'all';
        state.searchTerm = 'orgânico';
        elements.searchInput.value = 'orgânico';
        renderCategories();
        renderProducts();
        scrollToSection('#products');
    });

    // Checkout
    elements.checkoutBtn.addEventListener('click', checkout);

    // Overlay
    elements.overlay.addEventListener('click', () => {
        if (state.isCartOpen) toggleCart();
        if (state.isMobileMenuOpen) toggleMobileMenu();
    });

    // Footer category links
    document.querySelectorAll('.footer-links a[data-category]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            state.selectedCategory = link.dataset.category;
            renderCategories();
            renderProducts();
            scrollToSection('#products');
        });
    });

    // Tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (state.isCartOpen) toggleCart();
            if (state.isMobileMenuOpen) toggleMobileMenu();
        }
    });
}

// Navegação suave
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Gerenciar carrinho - FUNÇÕES CORRIGIDAS
function addToCart(fruitId) {
    const fruit = fruits.find(f => f.id === fruitId);
    if (!fruit) return;

    // Verificar se já existe no carrinho
    const existingItemIndex = state.cart.findIndex(item => item.id === fruitId);

    if (existingItemIndex > -1) {
        // Item já existe, verificar estoque
        const existingItem = state.cart[existingItemIndex];
        if (existingItem.quantity >= fruit.stock) {
            showToast('Estoque insuficiente!', 'error');
            return;
        }
        // Incrementar quantidade
        state.cart[existingItemIndex].quantity += 1;
    } else {
        // Adicionar novo item
        if (fruit.stock === 0) {
            showToast('Produto indisponível!', 'error');
            return;
        }
        state.cart.push({
            ...fruit,
            quantity: 1
        });
    }

    updateCartUI();
    saveToLocalStorage();
    showToast(`${fruit.name} adicionado ao carrinho!`, 'success');

    if (!state.isCartOpen) {
        toggleCart();
    }
}

function removeFromCart(fruitId) {
    const itemIndex = state.cart.findIndex(item => item.id === fruitId);
    if (itemIndex > -1) {
        const itemName = state.cart[itemIndex].name;
        state.cart.splice(itemIndex, 1);
        updateCartUI();
        saveToLocalStorage();
        showToast(`${itemName} removido do carrinho!`, 'success');
    }
}

function updateCartItemQuantity(fruitId, change) {
    const itemIndex = state.cart.findIndex(item => item.id === fruitId);
    if (itemIndex === -1) return;

    const item = state.cart[itemIndex];
    const fruit = fruits.find(f => f.id === fruitId);
    const newQuantity = item.quantity + change;

    if (newQuantity < 1) {
        removeFromCart(fruitId);
        return;
    }

    if (newQuantity > fruit.stock) {
        showToast('Estoque insuficiente!', 'error');
        return;
    }

    state.cart[itemIndex].quantity = newQuantity;
    updateCartUI();
    saveToLocalStorage();
}

// Atualizar toda a UI do carrinho
function updateCartUI() {
    updateCartCount();
    renderCartItems();
    updateCartTotals();
}

function updateCartCount() {
    const totalItems = state.cart.reduce((total, item) => total + item.quantity, 0);
    elements.cartCount.textContent = totalItems;
}

function updateCartTotals() {
    const subtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const total = subtotal; // Poderia adicionar taxas, frete, etc.

    elements.subtotalAmount.textContent = `R$ ${subtotal.toFixed(2)}`;
    elements.totalAmount.textContent = `R$ ${total.toFixed(2)}`;
}

function renderCartItems() {
    if (state.cart.length === 0) {
        elements.cartItems.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Seu carrinho está vazio</h3>
                <p>Adicione alguns produtos para continuar</p>
            </div>
        `;
        return;
    }

    elements.cartItems.innerHTML = state.cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image"
                 onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2YwZmRmNCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiMxNmEzNGEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5GcnV0YTwvdGV4dD48L3N2Zz4='">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn decrease" data-id="${item.id}">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Adicionar event listeners para os controles do carrinho
    elements.cartItems.addEventListener('click', (e) => {
        const button = e.target.closest('button');
        if (!button) return;

        const fruitId = parseInt(button.dataset.id);

        if (button.classList.contains('decrease')) {
            updateCartItemQuantity(fruitId, -1);
        } else if (button.classList.contains('increase')) {
            updateCartItemQuantity(fruitId, 1);
        } else if (button.classList.contains('remove-item')) {
            removeFromCart(fruitId);
        }
    });
}

// Gerenciar favoritos
function toggleFavorite(fruitId) {
    if (state.favorites.has(fruitId)) {
        state.favorites.delete(fruitId);
    } else {
        state.favorites.add(fruitId);
    }

    renderProducts();
    saveToLocalStorage();

    const fruit = fruits.find(f => f.id === fruitId);
    const action = state.favorites.has(fruitId) ? 'adicionado aos' : 'removido dos';
    showToast(`${fruit.name} ${action} favoritos!`, 'success');
}

// Toggle menus
function toggleCart() {
    state.isCartOpen = !state.isCartOpen;
    elements.cartSidebar.classList.toggle('active');
    elements.overlay.classList.toggle('active');
    document.body.style.overflow = state.isCartOpen ? 'hidden' : '';
}

function toggleMobileMenu() {
    state.isMobileMenuOpen = !state.isMobileMenuOpen;
    elements.mobileMenu.classList.toggle('active');
    elements.overlay.classList.toggle('active');
    document.body.style.overflow = state.isMobileMenuOpen ? 'hidden' : '';
}

// Checkout
function checkout() {
    if (state.cart.length === 0) {
        showToast('Seu carrinho está vazio!', 'error');
        return;
    }

    // Verificar estoque antes de finalizar
    const stockErrors = [];
    state.cart.forEach(item => {
        const fruit = fruits.find(f => f.id === item.id);
        if (fruit && item.quantity > fruit.stock) {
            stockErrors.push(`${item.name} - estoque insuficiente`);
        }
    });

    if (stockErrors.length > 0) {
        showToast(stockErrors.join(', '), 'error');
        return;
    }

    showToast('Compra finalizada com sucesso! Obrigado!', 'success');

    // Atualizar estoque
    state.cart.forEach(item => {
        const fruit = fruits.find(f => f.id === item.id);
        if (fruit) {
            fruit.stock -= item.quantity;
        }
    });

    // Limpar carrinho
    state.cart = [];
    updateCartUI();
    renderProducts();
    saveToLocalStorage();

    setTimeout(() => {
        toggleCart();
    }, 2000);
}

// Limpar filtros
function clearFilters() {
    state.selectedCategory = 'all';
    state.searchTerm = '';
    elements.searchInput.value = '';
    renderCategories();
    renderProducts();
    showToast('Filtros limpos!', 'success');
}

// Notificações
function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}"></i>
        </div>
        <div class="toast-message">${message}</div>
    `;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('active'), 100);

    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Local Storage
function saveToLocalStorage() {
    localStorage.setItem('frutaria-cart', JSON.stringify(state.cart));
    localStorage.setItem('frutaria-favorites', JSON.stringify([...state.favorites]));
}

function loadFromLocalStorage() {
    try {
        const savedCart = localStorage.getItem('frutaria-cart');
        const savedFavorites = localStorage.getItem('frutaria-favorites');

        if (savedCart) {
            state.cart = JSON.parse(savedCart);
        }

        if (savedFavorites) {
            state.favorites = new Set(JSON.parse(savedFavorites));
        }
    } catch (error) {
        console.log('Não foi possível carregar dados salvos');
        // Reset em caso de erro
        state.cart = [];
        state.favorites = new Set();
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', init);