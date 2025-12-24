let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.querySelectorAll(".cart").forEach(button => {
    button.addEventListener("click", function (e) {
        e.preventDefault();

        const product = {
            name: this.dataset.name,
            price: Number(this.dataset.price),
            image: this.dataset.image,
            quantity: 1
        };

        const existingProduct = cart.find(item => item.name === product.name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        alert(product.name + " added to cart");
    });
});
