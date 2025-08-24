document.addEventListener('DOMContentLoaded', () => {
    const productListContainer = document.getElementById('product-list');
    const categoryFilter = document.getElementById('category-filter');
    const sortBy = document.getElementById('sort-by');

    const products = [
        { id: 1, name: 'Wireless Headphones', price: 99.99, category: 'electronics' },
        { id: 2, name: 'Running Shoes', price: 65.50, category: 'apparel' },
        { id: 3, name: 'Smart Watch', price: 150.00, category: 'electronics' },
        { id: 4, name: 'Cotton T-shirt', price: 15.00, category: 'apparel' },
        { id: 5, name: 'Sofa Bed', price: 450.00, category: 'home' },
        { id: 6, name: 'Coffee Maker', price: 80.25, category: 'home' }
    ];

    const renderProducts = (productsToRender) => {
        productListContainer.innerHTML = '';
        if (productsToRender.length === 0) {
            productListContainer.innerHTML = '<p>No products match your criteria.</p>';
            return;
        }

        productsToRender.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p class="product-category">Category: ${product.category}</p>
            `;
            productListContainer.appendChild(productCard);
        });
    };

    const filterAndSortProducts = () => {
        let filteredProducts = [...products];

        // Filtering
        const selectedCategory = categoryFilter.value;
        if (selectedCategory !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
        }

        // Sorting
        const sortValue = sortBy.value;
        if (sortValue === 'price-asc') {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (sortValue === 'price-desc') {
            filteredProducts.sort((a, b) => b.price - a.price);
        }

        renderProducts(filteredProducts);
    };

    // Event Listeners for Filtering and Sorting
    categoryFilter.addEventListener('change', filterAndSortProducts);
    sortBy.addEventListener('change', filterAndSortProducts);

    // Initial render
    filterAndSortProducts();
});