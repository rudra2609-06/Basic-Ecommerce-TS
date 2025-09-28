document.addEventListener('DOMContentLoaded', () => {
	interface Product {
		name: string;
		id: number;
		price: number;
	}

	const products: Product[] = [
		{ name: "Product 1", id: 1, price: 29.79 },
		{ name: "Product 2", id: 2, price: 10.57 },
		{ name: "Product 3", id: 3, price: 18.56 },
	];

	const showCaseProducts = document.querySelector("#products-list") as HTMLDivElement;
	const cartItems = document.querySelector("#cart-items") as HTMLDivElement;
	const emptyCartMsg = document.querySelector("#empty-cart-msg") as HTMLParagraphElement;
	const cartSummary = document.querySelector("#cart-summary") as HTMLDivElement;
	const totalPrice = document.querySelector("#cart-total-price") as HTMLSpanElement;
	const checkoutBtn = document.querySelector("#checkout-button") as HTMLButtonElement;
	const clearAll = document.querySelector("#clear-all") as HTMLButtonElement;

	let cart: Product[] = JSON.parse(localStorage.getItem("CartProducts")!) || [];

	renderCart();

	products.forEach(product => {
		const availableProductDisplayDiv = document.createElement("div") as HTMLDivElement;
		availableProductDisplayDiv.classList.add('products');
		availableProductDisplayDiv.innerHTML = `
			<span>${product.name} - $${product.price.toFixed(2)}</span>
			<button class="add-to-cart-Btn" data-id="${product.id}">Add To Cart</button>
			<button class="remove-btn" data-id="${product.id}">Remove</button>
		`;
		showCaseProducts.appendChild(availableProductDisplayDiv);
	});

	showCaseProducts.addEventListener('click', (e) => {
		const target = e.target as HTMLElement;

		if (target.classList.contains("add-to-cart-Btn")) {
			const productID = parseInt(target.getAttribute("data-id")!);
			const productToAdd = products.find(p => p.id === productID);
			if (productToAdd) addToCart(productToAdd);
		}

		if (target.classList.contains("remove-btn")) {
			const productID = parseInt(target.getAttribute("data-id")!);
			const productToRemove = products.find(p => p.id === productID);
			if (productToRemove) removeFromCart(productToRemove);
		}
	});

	function addToCart(product: Product): void {
		cart.push(product);
		saveCart();
		renderCart();
	}

	function removeFromCart(product: Product): void {
		cart = cart.filter(p => p.id !== product.id);
		saveCart();
		renderCart();
	}

	function renderCart(): void {
		cartItems.textContent = "";
		let sum = 0;

		if (cart.length > 0) {
			emptyCartMsg.classList.add('hidden');
			cartSummary.classList.remove('hidden');

			cart.forEach((item) => {
				sum += item.price;
				const cartItem = document.createElement('div');
				cartItem.textContent = `${item.name} - $${item.price.toFixed(2)}`;
				cartItems.appendChild(cartItem);
			});

			totalPrice.textContent = `$${sum.toFixed(2)}`;
		} else {
			totalPrice.textContent = `$0.00`;
			emptyCartMsg.classList.remove('hidden');
		}
	}

	checkoutBtn.addEventListener('click', () => {
		if (cart.length === 0) {
			alert("Please Add Atleast One Product");
		} else {
			cart = [];
			saveCart();
			alert("Checkout Successfully");
			renderCart();
		}
	});

	clearAll.addEventListener('click', () => {
		cart = [];
		saveCart();
		renderCart();
	});

	function saveCart(): void {
		localStorage.setItem("CartProducts", JSON.stringify(cart));
	}
});
