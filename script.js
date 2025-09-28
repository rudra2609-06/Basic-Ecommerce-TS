document.addEventListener('DOMContentLoaded', function () {
    ;
    var products = [
        { name: "Product 1", id: 1, price: 29.79 },
        { name: "Product 2", id: 2, price: 10.57 },
        { name: "Product 3", id: 3, price: 18.56 },
    ];
    var showCaseProducts = document.querySelector("#products-list");
    var cartItems = document.querySelector("#cart-items");
    var emptyCartMsg = document.querySelector("#empty-cart-msg");
    var cartSummary = document.querySelector("#cart-summary");
    var totalPrice = document.querySelector("#cart-total-price");
    var checkoutBtn = document.querySelector("#checkout-button");
    var clearAll = document.querySelector("#clear-all");
    var cart = JSON.parse(localStorage.getItem("CartProducts")) || [];
    renderCart();
    products.forEach(function (product) {
        var availableProductDisplayDiv = document.createElement("div");
        availableProductDisplayDiv.classList.add('products');
        availableProductDisplayDiv.innerHTML = "\n\t\t\t\t\t\t\t\t\t\t\t\t<span>".concat(product.name, " - $").concat(product.price, "</span>\n\t\t\t\t\t\t\t\t\t\t\t\t<button class = \"add-to-cart-Btn\" data-id = \"").concat(product.id, "\">Add To Cart</button>\n\t\t\t\t\t\t\t\t\t\t\t\t<button class = \"remove-btn\" data-id = \"").concat(product.id, "\">Remove</button>\n\t\t\t\t\t\t\t\t\t\t\t\t");
        showCaseProducts.appendChild(availableProductDisplayDiv);
        ;
    });
    showCaseProducts.addEventListener('click', function (e) {
        var target = e.target;
        if (target.classList.contains("add-to-cart-Btn")) {
            var productID_1 = parseInt(target.getAttribute("data-id"));
            var productToAdd = products.find(function (p) { return p.id === productID_1; });
            if (productToAdd)
                addToCart(productToAdd); //find can return undefined
        }
        if (target.classList.contains("remove-btn")) {
            var productID_2 = parseInt(target.getAttribute("data-id"));
            var productToRemove = products.find(function (p) { return p.id === productID_2; });
            if (productToRemove)
                removeFromCart(productToRemove);
        }
    });
    function addToCart(product) {
        cart.push(product);
        saveCart();
        renderCart();
    }
    function removeFromCart(product) {
        cart = cart.filter(function (p) { return p.id !== product.id; });
        saveCart();
        renderCart();
    }
    function renderCart() {
        cartItems.textContent = "";
        var sum = 0;
        if (cart.length > 0) {
            emptyCartMsg.classList.add('hidden');
            cartSummary.classList.remove('hidden');
            cart.forEach(function (item) {
                sum += item.price;
                var cartItem = document.createElement('div');
                cartItem.textContent = "".concat(item.name, " - ").concat(item.price.toFixed(2));
                cartItems.appendChild(cartItem);
            });
            totalPrice.textContent = "$".concat(sum.toFixed(2));
        }
        else {
            totalPrice.textContent = "$0.00";
            emptyCartMsg.classList.remove('hidden');
        }
    }
    checkoutBtn.addEventListener('click', function () {
        if (cart.length === 0) {
            alert("Please Add Atleast One Product");
        }
        else {
            cart = [];
            saveCart();
            alert("Checkout Successfully");
            renderCart(); //else block will run of render cart
        }
    });
    clearAll.addEventListener('click', function () {
        cart = [];
        saveCart();
        renderCart();
    });
    function saveCart() {
        localStorage.setItem("CartProducts", JSON.stringify(cart));
    }
});
