    cartBox.querySelector(".cart-quantity").addEventListener('click', (e) => {
        const numberElement = cartBox.querySelector('.number');
        const decrementbtn = cartBox.querySelector('#decrement');

        let quantity = numberElement.textContent;
        if (e.target.id === "decrement" && quantity > 1) {
            quantity--;
            if (quantity === 1) {
                decrementbtn.style.color = "#999";
            }

   