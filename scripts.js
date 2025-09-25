
document.addEventListener('DOMContentLoaded', () => {

    const products = [
        {id: 1, name: "Product 1", price: 29.99},
        {id: 2, name: "Product 2", price: 19.99},
        {id: 3, name: "Product 3", price: 59.99},
    ];

    const cart = []

    const productList = document.getElementById("product-list");
    const cartItems = document.getElementById("cart-items");
    const emptyCartMessage = document.getElementById("empty-cart");
    const cartTotalMessage = document.getElementById("cart-total");
    const totalPriceDisplay = document.getElementById("total-price");
    const checkOutBtn = document.getElementById("checkout-btn");
    const emptyCartBtn = document.getElementById("emptycart-btn");
    const gitDark = document.getElementById("git-dark")
    const gitLight = document.getElementById("git-light")
    
    products.forEach(prodcut => {
        const prodcutDiv = document.createElement('div')
        prodcutDiv.classList.add('product')
        prodcutDiv.innerHTML = `
            <span>${prodcut.name} - $${prodcut.price.toFixed(2)}</span>
            <button data-id="${prodcut.id}">Add to Cart</button>
        `;
        productList.appendChild(prodcutDiv);
    });

    productList.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            e.target.getAttribute('data-id')
            const productId = parseInt(e.target.getAttribute('data-id'));
            const prodcut = products.find(p => p.id === productId)
            addToCart(prodcut)
            renderCart()
        }
        
    });

    emptyCartBtn.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            emptyCart();
        }
    })

    function emptyCart() {
        cart.length = 0;
        totalPrice = 0;
        totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`
        emptyCartMessage.classList.remove('hidden');
        cartTotalMessage.classList.remove('hidden');
        cartItems.innerText = ""
    }

    function addToCart(prodcut) {
        cart.push(prodcut);
    }

    let totalPrice = 0
    function renderCart() {
        console.log('Render Done');
        
        cartItems.innerText = "";

        if (cart.length > 0) {
            emptyCartMessage.classList.add('hidden');
            cartTotalMessage.classList.remove('hidden');
            cart.forEach((item, index) => {
                totalPrice += item.price;
                const cartItem = document.createElement('div')
                cartItem.innerHTML = `
                    ${item.name} - $${item.price.toFixed(2)}
                `
                cartItems.appendChild(cartItem);
                totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`
            })
            
        }
        else {
            emptyCartMessage.classList.remove("hidden");
            emptyCartMessage.textContent = `$0.00`
        }
        
    }   
    
    checkOutBtn.addEventListener('click', () => {
        cart.length = 0
        alert("Checkout Successfully")
        totalPrice = 0
        // renderCart()
        // cartTotalMessage.textContent = `$0.00`
    })

    const themeToggle = document.querySelector('#checkbox');

    
    const switchTheme = (e) => {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark'); 
            gitDark.classList.remove('hidden');
            gitLight.classList.add('hidden');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            gitLight.classList.remove('hidden');
            gitDark.classList.add('hidden');
        }
    };

    themeToggle.addEventListener('change', switchTheme, false);

    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            themeToggle.checked = true;
        }
    }
});