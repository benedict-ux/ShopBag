function addToCart(productName) {
    alert(productName + " has been added to your cart!");
}

function shopNow() {
    alert("Scrolling to products...");
    window.scrollTo({
        top: document.querySelector(".products").offsetTop,
        behavior: "smooth"
    });
}
