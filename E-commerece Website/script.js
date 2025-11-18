const bar = document.getElementById('bar');
const nav = document.getElementById('navbar');
const close = document.querySelector('#close')

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}




/*     Search box    */
// 🔎 SEARCH BAR (works across pages)
const searchInput = document.getElementById("searchInput");
if (searchInput) {
    searchInput.addEventListener("keyup", function (event) {
        if (event.key === "Enter") {  // press Enter to search
            let query = searchInput.value.trim();
            if (query) {
                // Save search keyword in localStorage
                localStorage.setItem("searchQuery", query.toLowerCase());
                // Redirect to shop.html
                window.location.href = "shop.html";
            }
        }
    });
}

// 🔎 FILTER PRODUCTS ON shop.html
window.addEventListener("DOMContentLoaded", function () {
    let query = localStorage.getItem("searchQuery");
    if (query) {
        let products = document.querySelectorAll(".pro");
        let found = false;

        products.forEach(product => {
            let title = product.querySelector(".des h5").textContent.toLowerCase();
            if (title.includes(query)) {
                product.style.display = "block"; // show matching
                found = true;
            } else {
                product.style.display = "none"; // hide non-matching
            }
        });

        // Show "No Results Found" if nothing matched
        let noResults = document.getElementById("noResults");
        if (noResults) {
            noResults.style.display = found ? "none" : "block";
        }

        // Clear query so it's not reused next time
        localStorage.removeItem("searchQuery");
    }
});





//************************** Add to Cart **************************\\


const cart = document.querySelector('.cart');
const bag = document.querySelector('#shopping-bag');
const bag2 = document.querySelector('#shoping-bag');
const cartClose = document.querySelector('#cart-close');
const cartContent = document.querySelector(".cart-content");

bag.addEventListener('click', (e) => {
    e.preventDefault(); // prevent page reload
    cart.classList.add('active');
});
bag2.addEventListener('click', (e) => {
    e.preventDefault(); // prevent page reload
    cart.classList.add('active');
});

cartClose.addEventListener('click', () => {
    cart.classList.remove('active');
});


function addToCart(productBox) {
    let productImfSrc = productBox.querySelector("img").src;
    let productTitle = productBox.querySelector("h5").textContent;
    let productPrice = productBox.querySelector("h4").textContent;

    // const cartItems = cartContent.querySelectorAll('.cart-product-itle');
    // for (let item of cartItems) {
    //     if (item.textContent === productTitle) {
    //         alert("This item is already in the cart.")
    //         return;
    //     }
    // }


    const cartBox = document.createElement("div");

    cartBox.classList.add('cart-box');
    cartBox.innerHTML = `
    <div class="img">
        <img src= "${productImfSrc}" class="cart-image" alt="">
    </div>
    <div class="cart-details">
        <h2 class="cart-product-itle">${productTitle}</h2>
            <span class="cart-price">${productPrice}</span>
            <div class="cart-quantity">
                <button id="decrement">-</button>
                <span class="number">1</span>
                <button id="increment">+</button>
            </div>
    </div>
    <i class="fa-solid fa-trash cart-remove"></i>

    `;
    cartContent.appendChild(cartBox);

    cartBox.querySelector(".cart-remove").addEventListener("click", () => {
        cartBox.remove();
        updateTotal();

    });



    cartBox.querySelector(".cart-quantity").addEventListener('click', (e) => {
        const numberElement = cartBox.querySelector('.number');
        const decrementbtn = cartBox.querySelector('#decrement');

        let quantity = numberElement.textContent;
        if (e.target.id === "decrement" && quantity > 1) {
            quantity--;
            if (quantity === 1) {
                decrementbtn.style.color = "#999";
            }

        }
        else if (e.target.id === "increment") {
            quantity++;
            decrementbtn.style.color = "#333";
        }

        numberElement.textContent = quantity;
        updateTotal();


    })
    updateTotal();
};


const addCartButtons = document.querySelectorAll(".add-cart");
addCartButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        const productBox = button.closest(".pro");
        addToCart(productBox);
    });
});


function addCart(productBox) {
    let productImfSrc = productBox.querySelector("#MainImg").src;
    let productTitle = productBox.querySelector("h4").textContent;
    let productPrice = productBox.querySelector("h2").textContent;

    // const cartItems = cartContent.querySelectorAll('.cart-product-itle');
    // for (let item of cartItems) {
    //     if (item.textContent === productTitle) {
    //         alert("This item is already in the cart.")
    //         return;
    //     }
    // }


    const cartBox = document.createElement("div");

    cartBox.classList.add('cart-box');
    cartBox.innerHTML = `
    <div class="img">
        <img src= "${productImfSrc}" class="cart-image" alt="">
    </div>
    <div class="cart-details">
        <h2 class="cart-product-itle">${productTitle}</h2>
            <span class="cart-price">${productPrice}</span>
            <div class="cart-quantity">
                <button id="decrement">-</button>
                <span class="number">1</span>
                <button id="increment">+</button>
            </div>
    </div>
    <i class="fa-solid fa-trash cart-remove"></i>

    `;
    cartContent.appendChild(cartBox);

    cartBox.querySelector(".cart-remove").addEventListener("click", () => {
        cartBox.remove();
        updateTotal();

    });



    cartBox.querySelector(".cart-quantity").addEventListener('click', (e) => {
        const numberElement = cartBox.querySelector('.number');
        const decrementbtn = cartBox.querySelector('#decrement');

        let quantity = numberElement.textContent;
        if (e.target.id === "decrement" && quantity > 1) {
            quantity--;
            if (quantity === 1) {
                decrementbtn.style.color = "#999";
            }

        }
        else if (e.target.id === "increment") {
            quantity++;
            decrementbtn.style.color = "#333";
        }

        numberElement.textContent = quantity;
        updateTotal();


    })
    updateTotal();
};
const addCartBtn = document.querySelectorAll('#add-cart');
addCartBtn.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        const productBox = btn.closest("#prodetails");
        addCart(productBox);
    });
});


function updateTotal() {
    const cartBoxes = document.querySelectorAll('.cart-box');
    let total = 0;

    cartBoxes.forEach(box => {
        const priceElement = box.querySelector('.cart-price');
        const quantityElement = box.querySelector('.number');

        let price = parseFloat(priceElement.textContent.replace('$', ''));
        let quantity = parseInt(quantityElement.textContent);

        total += price * quantity;
    });

    document.querySelector('.total-price').textContent = `$${total.toFixed(2)}`;
}


const navbar = document.querySelectorAll('#nav');
const wrapper = document.querySelector('.wrapper');
const loginSignup = document.querySelector('#loginSignup');
loginSignup.addEventListener('click', (e) => {
    e.preventDefault(); // prevent page reload
    loginSignup.classList.add('loginactive')
    navbar.forEach((bar) => {
        bar.classList.remove('active')
    })
    wrapper.classList.add('active');

});