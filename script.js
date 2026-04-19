// let cart = JSON.parse(localStorage.getItem("cart")) || [];

// function addToCart(name, price, image) {
//     cart.push({name, price, image});
//     localStorage.setItem("cart", JSON.stringify(cart));
//     alert("Added to cart");
// }



/* 🛒 CART */
function addToCart(btn) {

    let card = btn.closest(".card");

    let name = card.querySelector("h3").innerText;
    let price = card.querySelector("p").innerText;
    let img = card.querySelector("img").src;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({ name, price, img });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " ajouté au panier 🛒");
}



// function displayCart() {
//     let container = document.getElementById("cartItems");
//     container.innerHTML = "";

//     cart.forEach(item => {
//         container.innerHTML += `
//         <div class="cart-item">
//             <img src="${item.image}" width="60">
//             <p>${item.name} - $${item.price}</p>
//         </div>
//         `;
//     });
// }
function displayCart() {
    let container = document.getElementById("cartItems");
    let total = 0;

    container.innerHTML = "";

    cart.forEach(item => {
        total += item.price;

        container.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}" width="60">
            <div>
                <p>${item.name}</p>
                <p>$${item.price}</p>
            </div>
        </div>
        `;
    });

    container.innerHTML += `<h3>Total: $${total} </h3>
    <button onclick="checkout()">Order Now</button>`;
}
function checkout() {
    let message = "Hello, I want to order:%0A";

    cart.forEach(item => {
        message += item.name + " - $" + item.price + "%0A";
    });

    window.open("https://wa.me/212660332107?text=" + message);
}







// function toggleLike(el) {
//     el.classList.toggle("liked");

//     if (el.classList.contains("liked")) {
//         el.innerHTML = "❤️";
//     } else {
//         el.innerHTML = "♡";
//     }

//     saveLikes();
// }






/* ❤️ LIKE */
// function toggleLike(el) {
//     el.classList.toggle("liked");
//     el.innerHTML = el.classList.contains("liked") ? "❤️" : "♡";
// }




function toggleLike(el) {
    let card = el.closest(".card");

    let product = {
        name: card.querySelector("h3").innerText,
        price: card.querySelector("p").innerText,
        img: card.querySelector("img").src,
        
    };

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    // ila deja kayn → n7ydo
    let index = favorites.findIndex(p => p.name === product.name && p.img === product.img);

    if (index !== -1) {
        favorites.splice(index, 1);
        el.classList.remove("liked");
        el.innerHTML = "♡";
    } else {
        favorites.push(product);
        el.classList.add("liked");
        el.innerHTML = "❤️";
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
}





function saveLikes() {
    let likes = [];
    document.querySelectorAll(".heart").forEach((heart, index) => {
        likes[index] = heart.classList.contains("liked");
    });
    localStorage.setItem("likes", JSON.stringify(likes));
}

function loadLikes() {
    let likes = JSON.parse(localStorage.getItem("likes")) || [];
    document.querySelectorAll(".heart").forEach((heart, index) => {
        if (likes[index]) {
            heart.classList.add("liked");
            heart.innerHTML = "❤️";
        }
    });
}

window.onload = loadLikes;



function filterSkin(skin) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let skins = card.dataset.skin;

        if (skin === "all" || skins.includes(skin)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}


